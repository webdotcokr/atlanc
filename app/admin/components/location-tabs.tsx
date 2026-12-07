'use client';

interface LocationTabsProps {
  activeTab: 'sinsa' | 'konkuk' | 'wangsimni' | 'apgujeong';
  onTabChange: (tab: 'sinsa' | 'konkuk' | 'wangsimni' | 'apgujeong') => void;
  sinsaCount?: number;
  konkukCount?: number;
  wangsimniCount?: number;
  apgujeongCount?: number;
}

export default function LocationTabs({
  activeTab,
  onTabChange,
  sinsaCount,
  konkukCount,
  wangsimniCount,
  apgujeongCount
}: LocationTabsProps) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onTabChange('sinsa')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'sinsa'
            ? 'bg-[#26D07C] text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        신사점
        {sinsaCount !== undefined && (
          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
            activeTab === 'sinsa' ? 'bg-white/20' : 'bg-gray-200'
          }`}>
            {sinsaCount}
          </span>
        )}
      </button>
      <button
        onClick={() => onTabChange('konkuk')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'konkuk'
            ? 'bg-[#26D07C] text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        건대점
        {konkukCount !== undefined && (
          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
            activeTab === 'konkuk' ? 'bg-white/20' : 'bg-gray-200'
          }`}>
            {konkukCount}
          </span>
        )}
      </button>
      <button
        onClick={() => onTabChange('wangsimni')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'wangsimni'
            ? 'bg-[#26D07C] text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        왕십리점
        {wangsimniCount !== undefined && (
          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
            activeTab === 'wangsimni' ? 'bg-white/20' : 'bg-gray-200'
          }`}>
            {wangsimniCount}
          </span>
        )}
      </button>
      <button
        onClick={() => onTabChange('apgujeong')}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          activeTab === 'apgujeong'
            ? 'bg-[#26D07C] text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        }`}
      >
        압구정점
        {apgujeongCount !== undefined && (
          <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
            activeTab === 'apgujeong' ? 'bg-white/20' : 'bg-gray-200'
          }`}>
            {apgujeongCount}
          </span>
        )}
      </button>
    </div>
  );
}
