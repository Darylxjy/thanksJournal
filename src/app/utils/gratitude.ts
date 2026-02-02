export type MoodType = 'normal' | 'happy' | 'sad';

export interface GratitudeEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodType;
  items: string[];
  aiResponse: string;
  createdAt: number;
}

export const MOOD_OPTIONS = [
  { value: 'normal' as MoodType, label: '一般', emoji: '🙂' },
  { value: 'happy' as MoodType, label: '开心', emoji: '😊' },
  { value: 'sad' as MoodType, label: '难过', emoji: '😔' },
];

export const STORAGE_KEY = 'gratitude_entries';

export const saveEntry = (entry: GratitudeEntry): void => {
  const entries = getAllEntries();
  const existingIndex = entries.findIndex(e => e.date === entry.date);
  
  if (existingIndex >= 0) {
    entries[existingIndex] = entry;
  } else {
    entries.push(entry);
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
};

export const getAllEntries = (): GratitudeEntry[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const getEntryByDate = (date: string): GratitudeEntry | undefined => {
  const entries = getAllEntries();
  return entries.find(e => e.date === date);
};

export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
};

export const formatDateISO = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const deleteEntry = (date: string): void => {
  const entries = getAllEntries();
  const filteredEntries = entries.filter(e => e.date !== date);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredEntries));
};

export const generateAIResponse = (mood: MoodType, items: string[]): string => {
  const responses = {
    happy: [
      '真为你感到开心。生活中总有这些美好的瞬间在滋养着我们，你能够捕捉到它们，本身就是一种能力。继续保持这份对生活的热爱吧。',
      '看到你今天这么开心，我也感受到了那份喜悦。这些小确幸串联起来，就是幸福本身。希望你每天都能找到这样的温暖时刻。',
      '你今天的感恩清单充满了积极的能量。能够欣赏生活中的美好，是一种了不起的品质。愿你一直保持这份对生活的热情和感知力。',
    ],
    normal: [
      '平淡的日子里，你依然在认真生活，这本身就很了不起。生活不必每天都充满激情，能够在平凡中找到值得感恩的事，已经是一种智慧。',
      '我看到了你今天记录的这些小事。平静的生活状态也很好，不必苛求每天都要有惊喜。你正在用自己的节奏好好生活。',
      '今天可能不是特别兴奋的一天，但你依然在记录感恩，这份坚持很珍贵。生活就是这样，有高峰也有平静，每一种状态都值得被看见。',
    ],
    sad: [
      '今天可能不太容易，但你依然在努力寻找值得感恩的事情，这需要很大的勇气。请对自己温柔一些，允许自己有低落的时刻，这也是生活的一部分。',
      '我能感受到你今天的不容易。即便在难过的时候，你还是在尝试看到生活中的光亮，这份努力我都看到了。给自己一个拥抱吧，你已经做得很好了。',
      '难过的情绪是真实的，感恩的心也是真实的。它们可以同时存在。你能够在情绪低落时依然记录这些，说明你一直在照顾自己的内心。慢慢来，一切都会好的。',
    ],
  };

  const moodResponses = responses[mood];
  const randomIndex = Math.floor(Math.random() * moodResponses.length);
  return moodResponses[randomIndex];
};
