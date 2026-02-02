import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Calendar as CalendarIcon } from 'lucide-react';
import { formatDateISO, getEntryByDate } from '@/app/utils/gratitude';

interface DatePickerModalProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  onClose: () => void;
}

export const DatePickerModal = ({ selectedDate, onDateSelect, onClose }: DatePickerModalProps) => {
  const [viewDate, setViewDate] = useState(new Date(selectedDate));
  
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const goToPrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const goToNextMonth = () => {
    // 不能选择未来的月份
    const nextMonth = new Date(year, month + 1, 1);
    const todayMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    if (nextMonth <= todayMonth) {
      setViewDate(nextMonth);
    }
  };

  // 获取当月第一天是星期几（0-6，0是星期日）
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  // 获取当月总天数
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // 获取上个月的总天数
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  // 构建日历数据
  const calendarDays: {
    day: number;
    date: string;
    isCurrentMonth: boolean;
    hasEntry: boolean;
    isToday: boolean;
    isFuture: boolean;
  }[] = [];

  // 填充上个月的日期
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const date = new Date(year, month - 1, day);
    const dateStr = formatDateISO(date);
    calendarDays.push({
      day,
      date: dateStr,
      isCurrentMonth: false,
      hasEntry: !!getEntryByDate(dateStr),
      isToday: dateStr === formatDateISO(today),
      isFuture: date > today,
    });
  }

  // 填充当月的日期
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateStr = formatDateISO(date);
    calendarDays.push({
      day,
      date: dateStr,
      isCurrentMonth: true,
      hasEntry: !!getEntryByDate(dateStr),
      isToday: dateStr === formatDateISO(today),
      isFuture: date > today,
    });
  }

  // 填充下个月的日期，补齐到6行
  const remainingDays = 42 - calendarDays.length; // 6行 * 7列 = 42
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(year, month + 1, day);
    const dateStr = formatDateISO(date);
    calendarDays.push({
      day,
      date: dateStr,
      isCurrentMonth: false,
      hasEntry: !!getEntryByDate(dateStr),
      isToday: dateStr === formatDateISO(today),
      isFuture: date > today,
    });
  }

  const handleDateClick = (item: typeof calendarDays[0]) => {
    if (item.isFuture) return; // 不能选择未来的日期
    const date = new Date(item.date);
    onDateSelect(date);
    onClose();
  };

  const selectedDateISO = formatDateISO(selectedDate);
  const isCurrentMonth = viewDate.getFullYear() === today.getFullYear() && 
                         viewDate.getMonth() === today.getMonth();

  return (
    <div 
      className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 标题栏 */}
        <div className="bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 px-fluid-lg py-fluid-lg flex items-center justify-between">
          <div className="flex items-center gap-fluid-sm text-white">
            <CalendarIcon size={22} />
            <h2 className="text-fluid-xl font-bold">选择日期</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-full transition-all"
          >
            <X size={22} className="text-white" />
          </button>
        </div>

        <div className="p-fluid-lg">
          {/* 月份切换 */}
          <div className="flex items-center justify-between mb-5">
            <button
              onClick={goToPrevMonth}
              className="p-fluid-sm bg-sky-50 hover:bg-sky-100 rounded-full transition-all hover:scale-110"
            >
              <ChevronLeft size={20} className="text-sky-600" />
            </button>
            <div className="flex items-center gap-fluid-sm px-fluid-md py-fluid-sm bg-gradient-to-r from-sky-50 to-cyan-50 rounded-full">
              <span className="text-fluid-lg font-bold text-gray-700">
                {year}年{month + 1}月
              </span>
            </div>
            <button
              onClick={goToNextMonth}
              disabled={isCurrentMonth}
              className="p-fluid-sm bg-sky-50 hover:bg-sky-100 rounded-full transition-all hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <ChevronRight size={20} className="text-sky-600" />
            </button>
          </div>

          {/* 星期标题 */}
          <div className="grid grid-cols-7 gap-2 mb-3">
            {['日', '一', '二', '三', '四', '五', '六'].map((day, index) => (
              <div
                key={day}
                className={`text-center text-fluid-sm font-semibold py-2 ${
                  index === 0 || index === 6 ? 'text-sky-400' : 'text-gray-500'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 日期格子 */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((item, index) => (
              <button
                key={index}
                onClick={() => handleDateClick(item)}
                disabled={item.isFuture}
                className={`aspect-square rounded-fluid-lg flex flex-col items-center justify-center transition-all text-fluid-base font-medium relative ${
                  item.isFuture
                    ? 'text-gray-300 cursor-not-allowed'
                    : item.isCurrentMonth
                    ? selectedDateISO === item.date
                      ? 'bg-gradient-to-br from-sky-400 via-cyan-400 to-emerald-400 text-white scale-105 shadow-lg cursor-pointer'
                      : item.isToday
                      ? 'bg-gradient-to-br from-sky-100 via-cyan-100 to-emerald-100 text-sky-600 hover:scale-110 cursor-pointer border-2 border-sky-300'
                      : 'text-gray-700 hover:bg-sky-50 hover:scale-110 cursor-pointer'
                    : 'text-gray-400 hover:bg-gray-50 hover:scale-110 cursor-pointer'
                }`}
              >
                {item.day}
                {item.hasEntry && (
                  <div className={`absolute -bottom-0.5 w-1 h-1 rounded-full ${
                    selectedDateISO === item.date
                      ? 'bg-white'
                      : 'bg-sky-400'
                  }`} />
                )}
              </button>
            ))}
          </div>

          {/* 提示信息 */}
          <div className="mt-5 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center gap-fluid-md text-fluid-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-sky-400" />
                <span>有记录</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded border-2 border-sky-300 bg-sky-100" />
                <span>今天</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
