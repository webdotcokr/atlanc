import { createServerClient } from './supabase/server';

export interface Store {
  id: string;
  label: string;
  name: string;
  hours: string;
  image: string;
  display_order: number;
  is_active: boolean;
}

// stores 테이블을 읽지 못할 때 메인에 보여 줄 기본 목록 (supabase/stores.sql 의 초기값과 같다)
const DEFAULT_STORES: Store[] = [
  { id: 'sinsa', label: '1호점', name: '아뜰랑 신사점', hours: '10:00 ~ 21:00', image: '/sinsa-office.webp', display_order: 1, is_active: true },
  { id: 'konkuk', label: '2호점', name: '아뜰랑 건대점', hours: '11:00 ~ 20:00', image: '/ku-office.webp', display_order: 2, is_active: true },
  { id: 'wangsimni', label: '3호점', name: '아뜰랑 왕십리점', hours: '11:00 ~ 20:00', image: '/wangsimni.webp', display_order: 3, is_active: true },
  { id: 'the-black', label: '4호점', name: '아뜰랑 더 블랙', hours: '10:00 ~ 21:00', image: '/the-black-office.webp', display_order: 4, is_active: true },
];

export async function loadActiveStores(): Promise<Store[]> {
  try {
    const { data, error } = await createServerClient()
      .from('stores')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true });
    if (error || !data) return DEFAULT_STORES;
    return data as Store[];
  } catch {
    return DEFAULT_STORES;
  }
}
