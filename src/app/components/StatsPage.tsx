import { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, Sparkles, Calendar as CalendarIcon, Settings, Heart, Trash2 } from 'lucide-react';
import { getAllEntries, MOOD_OPTIONS, formatDate, GratitudeEntry, deleteEntry, formatDateISO } from '@/app/utils/gratitude';
import { ReminderModal } from '@/app/components/ReminderModal';
import { DeleteConfirmModal } from '@/app/components/DeleteConfirmModal';

export const StatsPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEntry, setSelectedEntry] = useState<GratitudeEntry | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null); // 追踪选中的日期
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const entries = getAllEntries();

  const { year, month, firstDay, daysInMonth, prevMonthDays } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    return { year, month, firstDay, daysInMonth, prevMonthDays };
  }, [currentDate, refreshKey]);

  const getEntryForDate = (date: string): GratitudeEntry | undefined => {
    return entries.find(e => e.date === date);
  };

  const getMoodEmoji = (mood: string) => {
    return MOOD_OPTIONS.find(m => m.value === mood)?.emoji || '';
  };

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedEntry(null);
    setSelectedDate(null);
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedEntry(null);
    setSelectedDate(null);
  };

  const handleDateClick = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const entry = getEntryForDate(dateStr);
    const todayISO = formatDateISO(new Date());
    const isToday = dateStr === todayISO;
    
    // 如果是今天，即使没有数据也可以选中
    // 如果不是今天，只有有数据时才选中
    if (isToday || entry) {
      setSelectedDate(dateStr);
      setSelectedEntry(entry || null);
    }
  };

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    if (!selectedEntry) return;
    
    const deletedDate = selectedEntry.date;
    const todayISO = formatDateISO(new Date());
    const isDeletingToday = deletedDate === todayISO;
    
    deleteEntry(deletedDate);
    setSelectedEntry(null);
    
    // 如果删除的是今天的记录，保持今天被选中（显示空状态提示）
    // 如果删除的是其他日期，清除选中状态
    if (!isDeletingToday) {
      setSelectedDate(null);
    }
    
    setRefreshKey(prev => prev + 1);
    setShowDeleteModal(false);
  };

  // 默认选中当日（无论是否有记录）
  useEffect(() => {
    const today = new Date();
    const todayISO = formatDateISO(today);
    
    // 只在当前查看的月份是今天所在的月份时，才自动选中今天
    if (today.getFullYear() === year && today.getMonth() === month) {
      const todayEntry = getEntryForDate(todayISO);
      setSelectedDate(todayISO);
      setSelectedEntry(todayEntry || null);
    }
  }, [year, month, refreshKey]);

  // 统计本月记录天数
  const monthEntries = useMemo(() => {
    return entries.filter(e => {
      const entryDate = new Date(e.date);
      return entryDate.getMonth() === month && entryDate.getFullYear() === year;
    }).length;
  }, [entries, month, year, refreshKey]);

  // 生成日历格子
  const calendarDays = useMemo(() => {
    const days = [];

    // 上个月的尾部日期
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        day: prevMonthDays - i,
        isCurrentMonth: false,
        date: null,
      });
    }

    // 当前月的日期
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      days.push({
        day,
        isCurrentMonth: true,
        date: dateStr,
        entry: getEntryForDate(dateStr),
      });
    }

    // 下个月的开头日期，补足7的倍数
    const remainingDays = 7 - (days.length % 7);
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        days.push({
          day: i,
          isCurrentMonth: false,
          date: null,
        });
      }
    }

    return days;
  }, [year, month, daysInMonth, firstDay, prevMonthDays, refreshKey]);

  return (
    <div className="min-h-screen pb-24">
      <div className="container-fluid py-fluid-md">
        {/* 设置按钮 - 右上角 */}
        <div className="flex justify-end mb-fluid-md">
          <button
            onClick={() => setShowReminderModal(true)}
            className="p-fluid-md bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-all shadow-sm hover:shadow-md hover:scale-110"
          >
            <Settings size={22} className="text-sky-400" />
          </button>
        </div>

        {/* 统计卡片 */}
        <div className="mb-fluid-lg">
          <div className="bg-gradient-to-br from-sky-400 via-cyan-400 to-emerald-400 rounded-fluid-3xl p-fluid-lg shadow-lg shadow-sky-300/40 text-white">
            <div className="flex items-center gap-fluid-sm mb-fluid-md">
              <TrendingUp size={22} />
              <h2 className="text-fluid-xl font-bold">本月统计</h2>
            </div>
            <div className="flex items-end gap-fluid-md">
              <div className="text-fluid-4xl font-bold leading-none">{monthEntries}</div>
              <div className="text-fluid-lg mb-2 opacity-95">天记录</div>
            </div>
            <div className="mt-2 text-fluid-sm opacity-90">
              坚持记录，让感恩成为习惯 ✨
            </div>
          </div>
        </div>

        {/* 月份切换 */}
        <div className="flex items-center justify-between mb-5 px-2">
          <button
            onClick={goToPrevMonth}
            className="p-fluid-sm bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-all shadow-sm hover:shadow-md hover:scale-110"
          >
            <ChevronLeft size={22} className="text-gray-600" />
          </button>
          <div className="flex items-center gap-fluid-sm px-fluid-lg py-fluid-sm bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
            <CalendarIcon size={18} className="text-sky-400" />
            <h2 className="text-fluid-xl font-bold text-gray-700">
              {year}年{month + 1}月
            </h2>
          </div>
          <button
            onClick={goToNextMonth}
            className="p-fluid-sm bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-all shadow-sm hover:shadow-md hover:scale-110"
          >
            <ChevronRight size={22} className="text-gray-600" />
          </button>
        </div>

        {/* 日历 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-fluid-3xl p-fluid-lg mb-fluid-lg shadow-md">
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
            {calendarDays.map((item, index) => {
              const todayISO = formatDateISO(new Date());
              const isToday = item.date === todayISO;
              const isClickable = item.isCurrentMonth && (isToday || item.entry);
              
              return (
                <button
                  key={index}
                  onClick={() => {
                    if (item.isCurrentMonth && (isToday || item.entry)) {
                      handleDateClick(item.day);
                    }
                  }}
                  disabled={!isClickable}
                  className={`aspect-square rounded-fluid-xl flex flex-col items-center justify-center transition-all relative ${
                    item.isCurrentMonth
                      ? (item.entry || isToday)
                        ? selectedDate === item.date
                          ? 'bg-gradient-to-br from-sky-200 via-cyan-200 to-emerald-200 scale-105 cursor-pointer shadow-md border-2 border-sky-300'
                          : isToday && !item.entry
                          ? 'border-2 border-dashed border-sky-300 bg-sky-50/30 hover:bg-sky-50/50 hover:scale-110 cursor-pointer text-sky-500'
                          : 'bg-gradient-to-br from-sky-50 via-cyan-50 to-emerald-50 hover:scale-110 cursor-pointer shadow-sm hover:shadow-md border border-sky-100'
                        : 'bg-gray-50/50 text-gray-400'
                      : 'text-gray-300'
                  }`}
                >
                  <div className={`text-fluid-base font-semibold ${
                    selectedDate === item.date 
                      ? 'text-white' 
                      : isToday && !item.entry
                      ? 'text-sky-500'
                      : item.entry 
                      ? 'text-gray-700' 
                      : ''
                  }`}>
                    {item.day}
                  </div>
                  {item.entry && (
                    <div className="text-fluid-xl mt-0.5">
                      {getMoodEmoji(item.entry.mood)}
                    </div>
                  )}
                  {item.entry && (
                    <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
                      selectedDate === item.date
                        ? 'bg-white'
                        : 'bg-gradient-to-br from-sky-300 to-cyan-300'
                    }`} />
                  )}
                  {isToday && !item.entry && (
                    <div className="text-fluid-xs text-sky-400 mt-1">今天</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 选中日期的详情展示 */}
        {selectedDate && !selectedEntry && (
          // 选中了今天但今天没有记录的情况
          <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="bg-white/80 backdrop-blur-sm rounded-fluid-3xl p-fluid-xl shadow-md mb-fluid-lg text-center">
              <div className="text-fluid-4xl mb-4">📝</div>
              <h3 className="text-fluid-xl font-bold text-gray-700 mb-2">
                今天还没有记录
              </h3>
              <p className="text-fluid-base text-gray-500 mb-4">
                点击下方"记录"标签，开始记录今天的感恩小事吧 ✨
              </p>
              <div className="inline-flex items-center gap-fluid-sm px-fluid-md py-fluid-sm bg-gradient-to-r from-sky-50 to-cyan-50 rounded-full border border-sky-100">
                <Sparkles size={14} className="text-sky-400" />
                <span className="text-fluid-sm text-sky-600 font-medium">
                  每天记录,用心生活
                </span>
              </div>
            </div>
          </div>
        )}
        
        {selectedEntry && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="bg-white/80 backdrop-blur-sm rounded-fluid-3xl p-fluid-lg shadow-md mb-fluid-lg">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="text-fluid-xl font-bold text-gray-700 mb-1">
                    {formatDate(new Date(selectedEntry.date))}
                  </h3>
                  <div className="text-fluid-sm text-gray-400">那天的记录 💭</div>
                </div>
                {/* 删除按钮 */}
                <button
                  onClick={handleDeleteClick}
                  className="p-2 bg-red-50 text-red-400 rounded-full hover:bg-red-100 transition-all hover:scale-110"
                  title="删除这条记录"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              {/* 心情 */}
              <div className="mb-5 p-fluid-md bg-gradient-to-br from-sky-50/50 to-cyan-50/50 rounded-fluid-xl border border-sky-50">
                <div className="flex items-center gap-fluid-sm mb-2">
                  <Heart className="text-cyan-300" size={16} fill="currentColor" />
                  <div className="text-fluid-sm text-gray-500 font-medium">
                    当天心情
                  </div>
                </div>
                <div className="flex items-center gap-fluid-md">
                  <span className="text-fluid-3xl">{getMoodEmoji(selectedEntry.mood)}</span>
                  <span className="text-fluid-lg text-gray-700 font-semibold">
                    {MOOD_OPTIONS.find(m => m.value === selectedEntry.mood)?.label}
                  </span>
                </div>
              </div>

              {/* 感恩记录 */}
              <div className="mb-5">
                <div className="flex items-center gap-fluid-sm mb-3">
                  <div className="text-fluid-lg">✨</div>
                  <div className="text-fluid-base text-gray-500 font-semibold">
                    感恩记录
                  </div>
                </div>
                <div className="space-y-3">
                  {selectedEntry.items.map((item, index) => (
                    <div
                      key={index}
                      className="relative pl-4 py-fluid-md pr-4 bg-white rounded-fluid-lg border border-sky-50 text-fluid-base text-gray-600"
                      style={{ fontWeight: 400, lineHeight: 1.6 }}
                    >
                      <div className="absolute left-1.5 top-5 w-1.5 h-1.5 bg-gradient-to-br from-sky-300 to-cyan-300 rounded-full" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* AI 批注 */}
              <div>
                <div className="flex items-center gap-fluid-sm mb-3">
                  <Sparkles size={16} className="text-sky-400" />
                  <div className="text-fluid-base text-gray-500 font-semibold">
                    守护神的回应
                  </div>
                </div>
                <div
                  className="px-fluid-lg py-fluid-md bg-gradient-to-br from-sky-100/60 via-cyan-100/60 to-emerald-100/60 rounded-fluid-xl text-fluid-base text-gray-700 border-2 border-sky-200/50 shadow-sm"
                  style={{ fontWeight: 400, lineHeight: 1.7 }}
                >
                  {selectedEntry.aiResponse}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 底部装饰 */}
        {!selectedDate && (
          <div className="text-center">
            <div className="inline-flex items-center gap-fluid-sm text-fluid-sm text-gray-400">
              <Sparkles size={14} className="text-sky-300" />
              <span>记录你的每一天</span>
              <Sparkles size={14} className="text-cyan-300" />
            </div>
          </div>
        )}
      </div>

      <ReminderModal
        isOpen={showReminderModal}
        onClose={() => setShowReminderModal(false)}
      />

      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setShowDeleteModal(false)}
        date={selectedEntry ? formatDate(new Date(selectedEntry.date)) : ''}
      />
    </div>
  );
};
