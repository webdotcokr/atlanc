import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createServerClient } from '@/app/lib/supabase/server';
import { validateSession } from '@/app/lib/auth';

// 관리자 전용. 메인 페이지는 app/lib/stores.ts 로 직접 읽는다.
const FIELDS = ['label', 'name', 'hours', 'image', 'display_order', 'is_active'] as const;

function pickFields(body: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const key of FIELDS) if (body[key] !== undefined) out[key] = body[key];
  return out;
}

function hasEmptyRequired(row: Record<string, unknown>, keys: string[]) {
  return keys.some((key) => typeof row[key] !== 'string' || !(row[key] as string).trim());
}

function dbError(error: { code?: string; message: string }) {
  console.error('Stores DB error:', error);
  if (error.code === '23505') {
    return NextResponse.json({ error: '같은 이름의 지점이 이미 있습니다.' }, { status: 400 });
  }
  return NextResponse.json({ error: '처리하지 못했습니다. 잠시 후 다시 시도해 주세요.' }, { status: 500 });
}

const unauthorized = () =>
  NextResponse.json({ error: '로그인이 만료되었습니다. 다시 로그인해 주세요.' }, { status: 401 });

export async function GET() {
  if (!(await validateSession())) return unauthorized();
  const { data, error } = await createServerClient()
    .from('stores')
    .select('*')
    .order('display_order', { ascending: true });
  if (error) return dbError(error);
  return NextResponse.json({ stores: data });
}

export async function POST(request: Request) {
  if (!(await validateSession())) return unauthorized();
  const row = pickFields(await request.json());
  if (hasEmptyRequired(row, ['name', 'hours', 'image'])) {
    return NextResponse.json({ error: '지점명, 영업시간, 사진을 모두 입력해 주세요.' }, { status: 400 });
  }
  const { error } = await createServerClient().from('stores').insert(row);
  if (error) return dbError(error);
  revalidatePath('/');
  return NextResponse.json({ success: true }, { status: 201 });
}

export async function PUT(request: Request) {
  if (!(await validateSession())) return unauthorized();
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
  const row = pickFields(await request.json());
  if (hasEmptyRequired(row, ['name', 'hours', 'image'].filter((key) => key in row))) {
    return NextResponse.json({ error: '지점명, 영업시간, 사진을 모두 입력해 주세요.' }, { status: 400 });
  }
  const { error } = await createServerClient().from('stores').update(row).eq('id', id).select().single();
  if (error) return dbError(error);
  revalidatePath('/');
  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  if (!(await validateSession())) return unauthorized();
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
  const { error } = await createServerClient().from('stores').delete().eq('id', id);
  if (error) return dbError(error);
  revalidatePath('/');
  return NextResponse.json({ success: true });
}
