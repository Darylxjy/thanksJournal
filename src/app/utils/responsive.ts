// 响应式尺寸工具类
// 使用 clamp() 函数实现流畅的响应式尺寸

export const responsive = {
  // 文字大小 - 使用 clamp(最小值, 首选值, 最大值)
  text: {
    xs: 'clamp(0.625rem, 0.5rem + 0.5vw, 0.75rem)',    // 10px - 12px
    sm: 'clamp(0.75rem, 0.65rem + 0.4vw, 0.875rem)',   // 12px - 14px
    base: 'clamp(0.875rem, 0.8rem + 0.3vw, 1rem)',     // 14px - 16px
    md: 'clamp(0.9375rem, 0.85rem + 0.35vw, 1.0625rem)', // 15px - 17px
    lg: 'clamp(1rem, 0.9rem + 0.4vw, 1.125rem)',       // 16px - 18px
    xl: 'clamp(1.0625rem, 0.95rem + 0.45vw, 1.25rem)', // 17px - 20px
    '2xl': 'clamp(1.5rem, 1.3rem + 0.8vw, 1.75rem)',   // 24px - 28px
    '3xl': 'clamp(1.75rem, 1.5rem + 1vw, 2rem)',       // 28px - 32px
    '4xl': 'clamp(2.5rem, 2rem + 2vw, 3rem)',          // 40px - 48px
  },
  
  // 间距 - 使用 clamp()
  spacing: {
    xs: 'clamp(0.25rem, 0.2rem + 0.2vw, 0.375rem)',    // 4px - 6px
    sm: 'clamp(0.5rem, 0.4rem + 0.4vw, 0.75rem)',      // 8px - 12px
    md: 'clamp(0.75rem, 0.6rem + 0.6vw, 1rem)',        // 12px - 16px
    lg: 'clamp(1rem, 0.8rem + 0.8vw, 1.5rem)',         // 16px - 24px
    xl: 'clamp(1.5rem, 1.2rem + 1.2vw, 2rem)',         // 24px - 32px
    '2xl': 'clamp(2rem, 1.6rem + 1.6vw, 2.5rem)',      // 32px - 40px
  },
  
  // 圆角
  radius: {
    sm: 'clamp(0.5rem, 0.4rem + 0.4vw, 0.75rem)',      // 8px - 12px
    md: 'clamp(0.75rem, 0.6rem + 0.6vw, 1rem)',        // 12px - 16px
    lg: 'clamp(1rem, 0.8rem + 0.8vw, 1.5rem)',         // 16px - 24px
    xl: 'clamp(1.25rem, 1rem + 1vw, 1.75rem)',         // 20px - 28px
    '2xl': 'clamp(1.5rem, 1.2rem + 1.2vw, 2rem)',      // 24px - 32px
  },
  
  // 图标大小
  icon: {
    sm: 'clamp(0.875rem, 0.75rem + 0.5vw, 1rem)',      // 14px - 16px
    md: 'clamp(1rem, 0.875rem + 0.5vw, 1.125rem)',     // 16px - 18px
    lg: 'clamp(1.125rem, 1rem + 0.5vw, 1.375rem)',     // 18px - 22px
    xl: 'clamp(1.375rem, 1.125rem + 1vw, 1.5rem)',     // 22px - 24px
  },
};

// Tailwind CSS 自定义类名映射
export const getResponsiveClass = (key: keyof typeof responsive, size: string) => {
  return responsive[key][size as keyof typeof responsive[typeof key]];
};
