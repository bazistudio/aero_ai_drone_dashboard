import React from 'react';


import { useState, useEffect } from 'react';

function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState({
    name: "John Drone",
    email: "john@aeroai.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
  });
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Drone #A23 completed mission", time: "5 min ago", read: false },
    { id: 2, text: "Battery low on Drone #B45", time: "1 hour ago", read: false },
    { id: 3, text: "New firmware update available", time: "2 hours ago", read: true }
  ]);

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

  const handleLogout = () => {
    setIsLoggedIn(false);
    // Add your logout logic here
    console.log("User logged out");
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    // Add your login logic here
    console.log("User logged in");
  };

  const markNotificationAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const unreadNotifications = notifications.filter(notif => !notif.read).length;

  const navbarStyles = {
    navbar: {
      backgroundColor: 'var(--nav-bg)',
      borderBottom: '1px solid var(--border-color)',
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      backdropFilter: 'blur(10px)'
    },
    leftSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '3rem'
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      textDecoration: 'none',
      color: 'var(--text-primary)'
    },
    logoIcon: {
      width: '32px',
      height: '32px',
      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      color: 'white',
      fontSize: '14px'
    },
    searchBar: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '0.5rem 1rem',
      minWidth: '300px'
    },
    searchInput: {
      backgroundColor: 'transparent',
      border: 'none',
      outline: 'none',
      color: 'var(--text-primary)',
      fontSize: '14px',
      width: '100%',
      marginLeft: '0.5rem'
    },
    iconButton: {
      background: 'none',
      border: 'none',
      color: 'var(--text-secondary)',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '6px',
      position: 'relative',
      transition: 'all 0.3s ease'
    },
    notificationBadge: {
      position: 'absolute',
      top: '0',
      right: '0',
      backgroundColor: '#EF4444',
      color: 'white',
      borderRadius: '50%',
      width: '16px',
      height: '16px',
      fontSize: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold'
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '0.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease'
    },
    avatar: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      objectFit: 'cover'
    },
    userInfo: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start'
    },
    userName: {
      color: 'var(--text-primary)',
      fontSize: '14px',
      fontWeight: '600',
      margin: 0
    },
    userEmail: {
      color: 'var(--text-secondary)',
      fontSize: '12px',
      margin: 0
    },
    dropdown: {
      position: 'absolute',
      top: '100%',
      right: '0',
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      boxShadow: 'var(--shadow)',
      padding: '0.5rem',
      minWidth: '200px',
      zIndex: 1001
    },
    dropdownItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1rem',
      color: 'var(--text-primary)',
      textDecoration: 'none',
      borderRadius: '6px',
      transition: 'background-color 0.3s ease',
      cursor: 'pointer',
      border: 'none',
      background: 'none',
      width: '100%',
      fontSize: '14px'
    },
    notificationsPanel: {
      position: 'absolute',
      top: '100%',
      right: '0',
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      boxShadow: 'var(--shadow)',
      width: '320px',
      maxHeight: '400px',
      overflowY: 'auto',
      zIndex: 1001
    },
    notificationItem: {
      padding: '1rem',
      borderBottom: '1px solid var(--border-color)',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease'
    },
    notificationUnread: {
      backgroundColor: 'var(--bg-secondary)'
    }
  };

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav style={navbarStyles.navbar}>
      {/* Left Section - Logo and Search */}
      <div style={navbarStyles.leftSection}>
        <a href="/" style={navbarStyles.logo}>
          <div style={navbarStyles.logoIcon}>
            AI
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '18px' }}>Aero AI</div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Drone Dashboard</div>
          </div>
        </a>

        <div style={navbarStyles.searchBar}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <input 
            type="text" 
            placeholder="Search drones, missions, analytics..."
            style={navbarStyles.searchInput}
          />
        </div>
      </div>

      {/* Right Section - Icons and User */}
      <div style={navbarStyles.rightSection}>
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          style={navbarStyles.iconButton}
          aria-label="Toggle theme"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isDark ? (
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            ) : (
              <>
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </>
            )}
          </svg>
        </button>

        {/* Notifications Bell */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            style={navbarStyles.iconButton}
            aria-label="Notifications"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {unreadNotifications > 0 && (
              <span style={navbarStyles.notificationBadge}>
                {unreadNotifications}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div style={navbarStyles.notificationsPanel}>
              <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                <h4 style={{ margin: 0, color: 'var(--text-primary)' }}>Notifications</h4>
              </div>
              {notifications.map(notification => (
                <div 
                  key={notification.id}
                  style={{
                    ...navbarStyles.notificationItem,
                    ...(!notification.read ? navbarStyles.notificationUnread : {})
                  }}
                  onClick={() => markNotificationAsRead(notification.id)}
                >
                  <div style={{ color: 'var(--text-primary)', fontSize: '14px' }}>
                    {notification.text}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '0.25rem' }}>
                    {notification.time}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Settings */}
        <button 
          style={navbarStyles.iconButton}
          aria-label="Settings"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </button>

        {/* User Profile */}
        {isLoggedIn ? (
          <div style={{ position: 'relative' }}>
            <div 
              style={navbarStyles.userSection}
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              onMouseEnter={() => setShowUserDropdown(true)}
            >
              <img 
                src={user.avatar} 
                alt={user.name}
                style={navbarStyles.avatar}
              />
              <div style={navbarStyles.userInfo}>
                <p style={navbarStyles.userName}>{user.name}</p>
                <p style={navbarStyles.userEmail}>{user.email}</p>
              </div>
            </div>

            {/* User Dropdown */}
            {showUserDropdown && (
              <div 
                style={navbarStyles.dropdown}
                onMouseLeave={() => setShowUserDropdown(false)}
              >
                <button style={navbarStyles.dropdownItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  Profile
                </button>
                <button style={navbarStyles.dropdownItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                  </svg>
                  Settings
                </button>
                <div style={{ borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }}></div>
                <button 
                  onClick={handleLogout}
                  style={{ ...navbarStyles.dropdownItem, color: '#EF4444' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" y2="12" x2="9"/>
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button 
            onClick={handleLogin}
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;