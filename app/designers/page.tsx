import { createServerClient } from '@/app/lib/supabase/server';
import { toDesignerDisplay, type Designer as DbDesigner } from '@/app/lib/types/database';
import DesignersClient, { type DesignersByLocation, type Designer } from './DesignersClient';

// 관리자에서 저장하면 API 가 revalidatePath('/designers') 로 즉시 갱신한다. 이 값은 안전망.
export const revalidate = 3600;

async function loadDesigners(): Promise<DesignersByLocation | null> {
  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('designers')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    if (error || !data || data.length === 0) return null;
    const all = (data as DbDesigner[]).map((d) => ({ ...toDesignerDisplay(d), location: d.location }));
    const pick = (loc: string) => all.filter((d) => d.location === loc) as unknown as Designer[];
    return { sinsa: pick('sinsa'), konkuk: pick('konkuk'), wangsimni: pick('wangsimni'), apgujeong: pick('apgujeong') };
  } catch {
    return null;
  }
}

export default async function DesignersPage() {
  const data = await loadDesigners();
  return <DesignersClient initialData={data} />;
}
