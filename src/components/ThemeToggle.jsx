import { useState, useEffect } from 'react';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Inline styles
  const styles = {
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px 20px',
      border: '2px solid #6B7280',
      borderRadius: '50px',
      background: 'linear-gradient(135deg, #FFFFFF 0%, #F9FAFB 100%)',
      color: '#0A0F1C',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      margin: '1rem',
      position: 'relative',
      overflow: 'hidden'
    },
    buttonDark: {
      background: 'linear-gradient(135deg, #0A0F1C 0%, #1F2937 100%)',
      borderColor: '#2F80ED',
      color: '#FFFFFF',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
    },
    content: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      position: 'relative',
      zIndex: 2
    },
    iconWrapper: {
      position: 'relative',
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    sunIcon: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      transition: 'all 0.3s ease',
      opacity: 1
    },
    moonIcon: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%) rotate(-90deg)',
      transition: 'all 0.3s ease',
      opacity: 0
    },
    sunIconActive: {
      opacity: 1,
      transform: 'translate(-50%, -50%) rotate(180deg)'
    },
    moonIconActive: {
      opacity: 1,
      transform: 'translate(-50%, -50%) rotate(0deg)'
    }
  };

  return (
    <button 
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      style={{
        ...styles.button,
        ...(isDark ? styles.buttonDark : {}),
        transform: isDark ? 'translateY(-1px)' : 'none'
      }}
      onMouseOver={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = isDark 
          ? '0 10px 15px -3px rgba(47, 128, 237, 0.3)'
          : '0 10px 15px -3px rgba(0, 230, 168, 0.3)';
      }}
      onMouseOut={(e) => {
        e.target.style.transform = isDark ? 'translateY(-1px)' : 'none';
        e.target.style.boxShadow = isDark 
          ? '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
          : '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
      }}
    >
      <div style={styles.content}>
        <div style={styles.iconWrapper}>
          {/* Sun Icon */}
          <svg 
            style={{
              ...styles.sunIcon,
              ...(isDark ? {} : styles.sunIconActive)
            }}
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke={isDark ? "#2F80ED" : "#00E6A8"} 
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>

          {/* Moon Icon */}
          <svg 
            style={{
              ...styles.moonIcon,
              ...(isDark ? styles.moonIconActive : {})
            }}
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke={isDark ? "#00E6A8" : "#2F80ED"} 
            strokeWidth="2"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </div>
        
        <span style={{ color: 'inherit' }}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      </div>
    </button>
  );
}

export default ThemeToggle;