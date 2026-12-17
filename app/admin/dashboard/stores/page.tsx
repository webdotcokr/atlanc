'use client';

import { useEffect, useState } from 'react';
import type { Store } from '@/app/lib/stores';

type Draft = Omit<Store, 'id'> & { id?: string };

const inputClass =
  'w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#26D07C] focus:border-transparent outline-none';

async function request(url: string, init?: RequestInit) {
  const response = await fetch(url, init);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || '처리하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  return data;
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const messageOf = (err: unknown) => (err instanceof Error ? err.message : '처리하지 못했습니다.');

export default function StoresPage() {
  const [stores, setStores] = useState<Store[] | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [error, setError] = useState('');

  async function load() {
    const data = await request('/api/stores');
    setStores(data.stores);
  }

  useEffect(() => {
    load().catch((err) => setLoadError(messageOf(err)));
  }, []);

  async function run(action: () => Promise<void>) {
    setError('');
    setBusy(true);
    try {
      await action();
    } catch (err) {
      setError(messageOf(err));
    } finally {
      setBusy(false);
    }
  }

  const openNew = () => {
    const next = Math.max(0, ...(stores ?? []).map((s) => s.display_order)) + 1;
    setError('');
    setDraft({ label: `${next}호점`, name: '', hours: '10:00 ~ 21:00', image: '', display_order: next, is_active: true });
  };

  const upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    // 서버(Vercel) 요청 용량 한도가 4.5MB 라 그보다 작게 막는다
    if (file.size > 4 * 1024 * 1024) {
      setError('사진은 4MB 이하만 올릴 수 있습니다.');
      return;
    }
    run(async () => {
      const body = new FormData();
      body.append('file', file);
      body.append('location', 'stores');
      const data = await request('/api/upload', { method: 'POST', body });
      setDraft((d) => d && { ...d, image: data.path });
    });
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const { id, ...row } = draft;
    run(async () => {
      await request(id ? `/api/stores?id=${id}` : '/api/stores', json(id ? 'PUT' : 'POST', row));
      setDraft(null);
      await load();
    });
  };

  const toggle = (store: Store) =>
    run(async () => {
      await request(`/api/stores?id=${store.id}`, json('PUT', { is_active: !store.is_active }));
      await load();
    });

  const remove = (store: Store) => {
    if (!confirm(`"${store.name}" 지점을 삭제하시겠습니까?`)) return;
    run(async () => {
      await request(`/api/stores?id=${store.id}`, { method: 'DELETE' });
      await load();
    });
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">지점 관리</h1>
          <p className="text-gray-600 mt-1">메인 페이지 LOCATION에 보이는 지점을 관리합니다.</p>
        </div>
        {stores && !draft && (
          <button
            onClick={openNew}
            className="bg-[#26D07C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1fb86a] transition-colors"
          >
            지점 추가
          </button>
        )}
      </div>

      {(error || loadError) && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6">{error || loadError}</div>
      )}

      {draft ? (
        <form onSubmit={save} className="bg-white rounded-xl shadow-sm p-6 space-y-6 max-w-2xl text-gray-900">
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-medium text-gray-700">
              <span className="block mb-2">호점</span>
              <input
                value={draft.label}
                maxLength={50}
                onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                placeholder="예: 4호점"
                className={inputClass}
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              <span className="block mb-2">지점명 <span className="text-red-500">*</span></span>
              <input
                value={draft.name}
                maxLength={100}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="예: 아뜰랑 신사점"
                className={inputClass}
                required
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              <span className="block mb-2">영업시간 <span className="text-red-500">*</span></span>
              <input
                value={draft.hours}
                maxLength={100}
                onChange={(e) => setDraft({ ...draft, hours: e.target.value })}
                placeholder="예: 10:00 ~ 21:00"
                className={inputClass}
                required
              />
            </label>
            <label className="block text-sm font-medium text-gray-700">
              <span className="block mb-2">표시 순서</span>
              <input
                type="number"
                min={0}
                value={draft.display_order}
                onChange={(e) => setDraft({ ...draft, display_order: parseInt(e.target.value) || 0 })}
                className={inputClass}
              />
            </label>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">
              지점 사진 <span className="text-red-500">*</span>
            </p>
            {draft.image && (
              <img src={draft.image} alt="" className="w-72 aspect-[459/301] object-cover rounded-lg mb-3" />
            )}
            <label className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
              사진 선택
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} className="hidden" />
            </label>
            <p className="text-sm text-gray-500 mt-2">
              JPG, PNG, WebP 형식 (최대 4MB). 가로로 긴 사진이 잘 맞습니다.
            </p>
          </div>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={draft.is_active}
              onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })}
              className="w-5 h-5"
            />
            <span className="ml-2">활성화 (사이트에 표시)</span>
          </label>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={busy || !draft.image}
              className="flex-1 bg-[#26D07C] text-white py-3 rounded-lg font-semibold hover:bg-[#1fb86a] transition-colors disabled:opacity-50"
            >
              {busy ? '처리 중...' : draft.id ? '수정 완료' : '지점 추가'}
            </button>
            <button
              type="button"
              onClick={() => { setDraft(null); setError(''); }}
              className="px-8 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
          </div>
        </form>
      ) : stores ? (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                {['순서', '사진', '지점', '영업시간', '상태'].map((h) => (
                  <th key={h} className="px-6 py-4 text-left text-sm font-semibold text-gray-600">{h}</th>
                ))}
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stores.map((store) => (
                <tr key={store.id} className={store.is_active ? '' : 'bg-gray-50'}>
                  <td className="px-6 py-4 text-gray-600">{store.display_order}</td>
                  <td className="px-6 py-4">
                    <img src={store.image} alt="" className="w-24 aspect-[459/301] object-cover rounded-lg" />
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-500">{store.label}</p>
                    <p className="font-medium text-gray-900">{store.name}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{store.hours}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggle(store)}
                      disabled={busy}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                        store.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {store.is_active ? '활성' : '비활성'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => { setError(''); setDraft(store); }}
                      className="px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      수정
                    </button>
                    <button
                      onClick={() => remove(store)}
                      disabled={busy}
                      className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                    >
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !loadError && <p className="text-gray-500">불러오는 중...</p>
      )}
    </div>
  );
}
