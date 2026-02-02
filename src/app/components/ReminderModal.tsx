import { useState } from 'react';
import { X, Clock } from 'lucide-react';

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReminderModal = ({ isOpen, onClose }: ReminderModalProps) => {
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState('21:30');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-fluid-3xl shadow-xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* 装饰性渐变顶部 */}
        <div className="h-2 bg-gradient-to-r from-sky-200 via-cyan-200 to-emerald-200" />
        
        <div className="px-fluid-lg py-fluid-lg border-b border-sky-50 flex items-center justify-between">
          <div className="flex items-center gap-fluid-sm">
            <Clock size={20} className="text-sky-400" />
            <h3 className="text-fluid-xl font-bold text-gray-700">
              每日提醒设置
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        <div className="px-fluid-lg py-fluid-lg">
          <div className="flex items-center justify-between mb-5 p-fluid-md bg-gradient-to-r from-sky-50/50 to-cyan-50/50 rounded-fluid-xl border border-sky-100">
            <div className="flex items-center gap-fluid-md">
              <div className="text-fluid-2xl">⏰</div>
              <span className="text-fluid-md text-gray-600 font-medium">
                在这个时间提醒我写日记
              </span>
            </div>
            <button
              onClick={() => setReminderEnabled(!reminderEnabled)}
              className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
                reminderEnabled 
                  ? 'bg-gradient-to-r from-sky-300 to-cyan-300 shadow-md shadow-sky-200/40' 
                  : 'bg-gray-200'
              }`}
            >
              <div
                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                  reminderEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {reminderEnabled && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300 mb-5">
              <input
                type="time"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full px-fluid-lg py-fluid-md bg-white border border-sky-100 rounded-fluid-xl focus:outline-none focus:border-sky-200 focus:ring-4 focus:ring-sky-50 transition-all font-medium text-fluid-lg text-center"
              />
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-fluid-md px-fluid-md bg-gradient-to-r from-sky-300 via-cyan-300 to-emerald-300 text-white rounded-fluid-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-sky-200/50 font-semibold text-fluid-base"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
};
