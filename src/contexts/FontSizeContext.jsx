import React, { createContext, useContext, useState, useEffect } from 'react';

const FontSizeContext = createContext();

export function FontSizeProvider({ children }) {
  // Font sizes: small (90%), normal (100%), large (110%), xlarge (120%), xxlarge (130%)
  const fontSizes = ['small', 'normal', 'large', 'xlarge', 'xxlarge'];
  const fontSizeValues = {
    small: 0.9,
    normal: 1.0,
    large: 1.1,
    xlarge: 1.2,
    xxlarge: 1.3
  };

  const [fontSize, setFontSize] = useState(() => {
    const saved = localStorage.getItem('fontSize');
    return saved || 'normal';
  });

  useEffect(() => {
    localStorage.setItem('fontSize', fontSize);
    
    // Apply font size to document root
    const value = fontSizeValues[fontSize];
    document.documentElement.style.fontSize = `${value * 16}px`; // Base font is 16px
  }, [fontSize]);

  const increaseFontSize = () => {
    const currentIndex = fontSizes.indexOf(fontSize);
    if (currentIndex < fontSizes.length - 1) {
      setFontSize(fontSizes[currentIndex + 1]);
    }
  };

  const decreaseFontSize = () => {
    const currentIndex = fontSizes.indexOf(fontSize);
    if (currentIndex > 0) {
      setFontSize(fontSizes[currentIndex - 1]);
    }
  };

  const resetFontSize = () => {
    setFontSize('normal');
  };

  const canIncrease = fontSize !== fontSizes[fontSizes.length - 1];
  const canDecrease = fontSize !== fontSizes[0];

  return (
    <FontSizeContext.Provider value={{
      fontSize,
      fontSizeValue: fontSizeValues[fontSize],
      increaseFontSize,
      decreaseFontSize,
      resetFontSize,
      canIncrease,
      canDecrease
    }}>
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error('useFontSize must be used within FontSizeProvider');
  }
  return context;
}
