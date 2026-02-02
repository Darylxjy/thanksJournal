import { useState, useEffect } from 'react';
import { Plus, X, Sparkles, Heart, Edit2, ChevronDown, Calendar } from 'lucide-react';
import { MoodType, MOOD_OPTIONS, formatDate, formatDateISO, generateAIResponse, saveEntry, getEntryByDate } from '@/app/utils/gratitude';
import { DatePickerModal } from '@/app/components/DatePickerModal';

export const RecordPage = () => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);
  const [isEditing, setIsEditing] = useState(true);
  const selectedDateISO = formatDateISO(selectedDate);
  const existingEntry = getEntryByDate(selectedDateISO);

  const [mood, setMood] = useState<MoodType>('normal');
  const [items, setItems] = useState<string[]>(['', '', '']);
  const [aiResponse, setAiResponse] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);

  // 当选择的日期变化时，更新表单数据
  useEffect(() => {
    const entry = getEntryByDate(selectedDateISO);
    if (entry) {
      setMood(entry.mood);
      setItems(entry.items);
      setAiResponse(entry.aiResponse);
      setIsEditing(false);
    } else {
      setMood('normal');
      setItems(['', '', '']);
      setAiResponse('');
      setIsEditing(true);
    }
  }, [selectedDateISO]);

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const addItem = () => {
    if (items.length < 10) {
      setItems([...items, '']);
    }
  };

  const removeItem = (index: number) => {
    if (items.length > 3) {
      const newItems = items.filter((_, i) => i !== index);
      setItems(newItems);
    }
  };

  const handleSave = () => {
    const filledItems = items.filter(item => item.trim() !== '');
    
    if (filledItems.length === 0) {
      alert('请至少记录一件值得感恩的事 💕');
      return;
    }

    const response = generateAIResponse(mood, filledItems);
    
    const entry = {
      id: existingEntry?.id || Date.now().toString(),
      date: selectedDateISO,
      mood,
      items: filledItems,
      aiResponse: response,
      createdAt: existingEntry?.createdAt || Date.now(),
    };

    saveEntry(entry);
    setAiResponse(response);
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  // 获取最大可选日期（今天）
  const maxDate = formatDateISO(today);

  return (
    <div className="min-h-screen pb-24">
      <div className="container-fluid py-fluid-md">
        {/* 顶部装饰 */}
        <div className="text-center mb-fluid-lg">
          <div className="inline-flex items-center gap-fluid-sm px-fluid-md py-fluid-sm bg-white/80 backdrop-blur-sm rounded-full shadow-sm shadow-sky-100 mb-4">
            <Sparkles className="text-sky-400" size={18} />
            <span className="text-fluid-sm text-sky-500 font-semibold">
              今日感恩小记
            </span>
          </div>
          
          {/* 日期选择 */}
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => setShowDatePicker(true)}
              className="flex items-center gap-fluid-sm px-fluid-lg py-fluid-sm bg-white/60 backdrop-blur-sm rounded-full hover:bg-white/80 transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              <Calendar size={16} className="text-sky-400" />
              <span className="text-fluid-md text-gray-600 font-medium">
                {formatDate(selectedDate)}
              </span>
              <ChevronDown size={16} className="text-sky-400" />
            </button>
          </div>
        </div>

        {isEditing ? (
          // 编辑模式（空白待发布状态）
          <>
            {/* 心情选择 */}
            <div className="mb-fluid-lg">
              <div className="flex items-center gap-fluid-sm mb-fluid-md">
                <Heart className="text-cyan-300" size={18} fill="currentColor" />
                <h2 className="text-fluid-md font-semibold text-gray-700">
                  今天心情怎么样？
                </h2>
              </div>
              <div className="grid grid-cols-3 gap-fluid-md">
                {MOOD_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setMood(option.value)}
                    className={`relative py-fluid-md px-fluid-md rounded-fluid-xl border-2 transition-all duration-300 ${
                      mood === option.value
                        ? 'border-transparent bg-gradient-to-br from-sky-200 via-cyan-200 to-emerald-200 shadow-md shadow-sky-200/40 scale-105'
                        : 'border-sky-100 bg-white/80 backdrop-blur-sm hover:border-sky-200 hover:scale-102'
                    }`}
                  >
                    <div className="text-fluid-3xl mb-1 transform transition-transform hover:scale-110">
                      {option.emoji}
                    </div>
                    <div
                      className={`text-fluid-sm font-semibold ${
                        mood === option.value ? 'text-sky-700' : 'text-gray-600'
                      }`}
                    >
                      {option.label}
                    </div>
                    {mood === option.value && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <div className="w-2.5 h-2.5 bg-gradient-to-br from-sky-300 to-cyan-300 rounded-full" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 感恩记录 */}
            <div className="mb-fluid-lg">
              <div className="flex items-center gap-fluid-sm mb-fluid-md">
                <div className="text-fluid-lg">✨</div>
                <h2 className="text-fluid-md font-semibold text-gray-700">
                  今天让你感恩的小美好
                </h2>
              </div>
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div key={index} className="relative group">
                    <div className="absolute -left-3 top-4 w-2 h-2 bg-gradient-to-br from-sky-300 to-cyan-300 rounded-full" />
                    <textarea
                      value={item}
                      onChange={(e) => handleItemChange(index, e.target.value)}
                      placeholder={`分享第 ${index + 1} 件让你感到幸福的小事...`}
                      className="w-full px-fluid-lg py-fluid-md bg-white/80 backdrop-blur-sm border border-sky-100 rounded-fluid-xl resize-none focus:outline-none focus:border-sky-200 focus:ring-4 focus:ring-sky-50 transition-all placeholder:text-gray-400 shadow-sm hover:shadow-md text-fluid-md"
                      rows={3}
                      style={{ fontWeight: 400, lineHeight: 1.6 }}
                    />
                    {/* 只有第4条及以后才显示删除按钮 */}
                    {index >= 3 && (
                      <button
                        onClick={() => removeItem(index)}
                        className="absolute top-3 right-3 p-1.5 bg-red-50 text-red-400 rounded-full opacity-0 group-hover:opacity-100 transition-all hover:bg-red-100"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {items.length < 10 && (
                <button
                  onClick={addItem}
                  className="w-full mt-3 py-fluid-md px-fluid-md bg-white/80 backdrop-blur-sm border border-dashed border-sky-200 rounded-fluid-xl text-sky-500 hover:border-sky-300 hover:bg-sky-50/50 transition-all flex items-center justify-center gap-fluid-sm font-medium shadow-sm text-fluid-base"
                >
                  <Plus size={20} />
                  再添加一条小确幸 ✨
                </button>
              )}
            </div>

            {/* 保存按钮 */}
            <button
              onClick={handleSave}
              className="w-full py-fluid-lg px-fluid-lg bg-gradient-to-r from-sky-300 via-cyan-300 to-emerald-300 text-white rounded-fluid-3xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-sky-200/40 font-bold text-fluid-xl flex items-center justify-center gap-fluid-sm"
            >
              <Sparkles size={20} />
              {existingEntry ? '保存修改' : '完成今日记录'} 💝
            </button>
          </>
        ) : (
          // 查看模式（已发布后可修改状态）
          <>
            {/* 心情展示 */}
            <div className="mb-fluid-lg">
              <div className="flex items-center gap-fluid-sm mb-fluid-md">
                <Heart className="text-cyan-300" size={18} fill="currentColor" />
                <h2 className="text-fluid-md font-semibold text-gray-700">
                  心情
                </h2>
              </div>
              <div className="p-fluid-md bg-gradient-to-br from-sky-50/50 to-cyan-50/50 rounded-fluid-xl border border-sky-50">
                <div className="flex items-center gap-fluid-md">
                  <span className="text-fluid-3xl">{MOOD_OPTIONS.find(m => m.value === mood)?.emoji}</span>
                  <span className="text-fluid-lg text-gray-700 font-semibold">
                    {MOOD_OPTIONS.find(m => m.value === mood)?.label}
                  </span>
                </div>
              </div>
            </div>

            {/* 感恩记录展示 */}
            <div className="mb-fluid-lg">
              <div className="flex items-center gap-fluid-sm mb-fluid-md">
                <div className="text-fluid-lg">✨</div>
                <h2 className="text-fluid-md font-semibold text-gray-700">
                  感恩记录
                </h2>
              </div>
              <div className="space-y-3">
                {items.map((item, index) => (
                  <div
                    key={index}
                    className="relative pl-4 py-fluid-md pr-4 bg-white rounded-fluid-lg border border-sky-50 text-fluid-md text-gray-600 shadow-sm"
                    style={{ fontWeight: 400, lineHeight: 1.6 }}
                  >
                    <div className="absolute left-1.5 top-5 w-1.5 h-1.5 bg-gradient-to-br from-sky-300 to-cyan-300 rounded-full" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* 守护神回应 */}
            <div className="mb-fluid-lg">
              <div className="flex items-center gap-fluid-sm mb-fluid-md">
                <Sparkles size={18} className="text-sky-400" />
                <h2 className="text-fluid-md font-semibold text-gray-700">
                  守护神的回应
                </h2>
              </div>
              <div className="p-fluid-lg bg-gradient-to-br from-sky-100/60 via-cyan-100/60 to-emerald-100/60 rounded-fluid-xl border-2 border-sky-200/50 text-fluid-md text-gray-700 shadow-md"
                style={{ fontWeight: 400, lineHeight: 1.7 }}
              >
                {aiResponse}
              </div>
            </div>

            {/* 修改按钮 */}
            <button
              onClick={handleEdit}
              className="w-full py-fluid-md px-fluid-md bg-white border border-sky-200 text-sky-600 rounded-fluid-xl transition-all hover:scale-[1.02] active:scale-[0.98] hover:bg-sky-50 font-medium text-fluid-md flex items-center justify-center gap-fluid-sm"
            >
              <Edit2 size={18} />
              修改记录
            </button>
          </>
        )}

        {/* 装饰元素 */}
        <div className="mt-fluid-lg text-center">
          <div className="inline-flex items-center gap-fluid-sm text-fluid-sm text-gray-400">
            <span>每天记录</span>
            <span className="text-cyan-300">·</span>
            <span>用心生活</span>
            <span className="text-sky-300">·</span>
            <span>感恩当下</span>
          </div>
        </div>
      </div>

      {/* 日期选择弹窗 */}
      {showDatePicker && (
        <DatePickerModal
          selectedDate={selectedDate}
          onDateSelect={(date) => setSelectedDate(date)}
          onClose={() => setShowDatePicker(false)}
        />
      )}
    </div>
  );
};
