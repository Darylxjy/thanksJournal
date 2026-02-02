import { useState } from 'react';
import { BookHeart, Calendar } from 'lucide-react';
import { RecordPage } from '@/app/components/RecordPage';
import { StatsPage } from '@/app/components/StatsPage';

type TabType = 'record' | 'stats';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('record');

  return (
    <div className="min-h-screen">
      {/* 内容区域 */}
      <main className="pb-20">
        {activeTab === 'record' ? <RecordPage /> : <StatsPage />}
      </main>

      {/* 底部标签栏 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-sky-100 shadow-xl shadow-sky-100/50">
        <div className="container-fluid flex">
          <button
            onClick={() => setActiveTab('record')}
            className={`flex-1 py-fluid-md flex flex-col items-center gap-fluid-xs transition-all relative ${
              activeTab === 'record' 
                ? 'text-sky-500' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {activeTab === 'record' && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-sky-300 via-cyan-300 to-emerald-300 rounded-full" />
            )}
            <div className={`transition-transform ${activeTab === 'record' ? 'scale-110' : ''}`}>
              <BookHeart size={24} strokeWidth={2} fill={activeTab === 'record' ? 'currentColor' : 'none'} />
            </div>
            <span className={`text-fluid-xs font-semibold ${activeTab === 'record' ? 'text-transparent bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text' : ''}`}>
              记录
            </span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-fluid-md flex flex-col items-center gap-fluid-xs transition-all relative ${
              activeTab === 'stats' 
                ? 'text-sky-500' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {activeTab === 'stats' && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-sky-300 via-cyan-300 to-emerald-300 rounded-full" />
            )}
            <div className={`transition-transform ${activeTab === 'stats' ? 'scale-110' : ''}`}>
              <Calendar size={24} strokeWidth={2} fill={activeTab === 'stats' ? 'currentColor' : 'none'} />
            </div>
            <span className={`text-fluid-xs font-semibold ${activeTab === 'stats' ? 'text-transparent bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text' : ''}`}>
              统计
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
