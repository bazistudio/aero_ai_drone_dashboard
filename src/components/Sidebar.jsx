import React from 'react';

import { useState } from 'react';

function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  // Mock data for active drones
  const activeDrones = [
    { id: 'DRN-001', name: 'Alpha Scout', status: 'flying', battery: 85, signal: 'excellent' },
    { id: 'DRN-002', name: 'Beta Survey', status: 'hovering', battery: 45, signal: 'good' },
    { id: 'DRN-003', name: 'Gamma Mapper', status: 'returning', battery: 25, signal: 'weak' },
    { id: 'DRN-004', name: 'Delta Patrol', status: 'flying', battery: 70, signal: 'excellent' }
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', badge: null },
    { id: 'missions', label: 'Missions', icon: '🎯', badge: 3 },
    { id: 'analytics', label: 'Analytics', icon: '📈', badge: null },
    { id: 'media', label: 'Media Library', icon: '🖼️', badge: 12 },
    { id: 'control', label: 'Live Control', icon: '🎮', badge: 'Live' },
    { id: 'logs', label: 'Flight Logs', icon: '📝', badge: null },
    { id: 'drones', label: 'Drone Fleet', icon: '🚁', badge: null },
    { id: 'settings', label: 'Settings', icon: '⚙️', badge: null }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'flying': return '#10B981';
      case 'hovering': return '#F59E0B';
      case 'returning': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const getSignalIcon = (signal) => {
    switch (signal) {
      case 'excellent': return '📶';
      case 'good': return '📶';
      case 'weak': return '📶';
      default: return '📶';
    }
  };

  const getBatteryIcon = (battery) => {
    if (battery >= 75) return '🟢';
    if (battery >= 50) return '🟡';
    if (battery >= 25) return '🟠';
    return '🔴';
  };

  const sidebarStyles = {
    sidebar: {
      width: collapsed ? '80px' : '320px',
      backgroundColor: 'var(--nav-bg)',
      borderRight: '1px solid var(--border-color)',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: '70px',
      paddingTop: '20px',
      transition: 'all 0.3s ease',
      overflowY: 'auto',
      zIndex: 999
    },
    collapseButton: {
      position: 'absolute',
      top: '1rem',
      right: '1rem',
      background: 'none',
      border: 'none',
      color: 'var(--text-secondary)',
      cursor: 'pointer',
      padding: '0.5rem',
      borderRadius: '6px',
      transition: 'all 0.3s ease'
    },
    menu: {
      listStyle: 'none',
      padding: '1rem 0',
      margin: 0
    },
    menuItem: {
      display: 'flex',
      alignItems: 'center',
      padding: '0.75rem 1.5rem',
      color: 'var(--text-secondary)',
      textDecoration: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative',
      border: 'none',
      background: 'none',
      width: '100%',
      textAlign: 'left'
    },
    menuItemActive: {
      backgroundColor: 'var(--bg-secondary)',
      color: 'var(--accent-primary)',
      borderRight: '3px solid var(--accent-primary)'
    },
    menuIcon: {
      fontSize: '1.25rem',
      width: '24px',
      textAlign: 'center',
      marginRight: collapsed ? '0' : '1rem',
      transition: 'margin 0.3s ease'
    },
    menuLabel: {
      flex: 1,
      fontSize: '14px',
      fontWeight: '500',
      opacity: collapsed ? 0 : 1,
      transition: 'opacity 0.3s ease',
      whiteSpace: 'nowrap'
    },
    badge: {
      backgroundColor: 'var(--accent-primary)',
      color: 'white',
      borderRadius: '12px',
      padding: '2px 8px',
      fontSize: '11px',
      fontWeight: '600',
      marginLeft: '0.5rem'
    },
    liveBadge: {
      backgroundColor: '#EF4444',
      color: 'white',
      borderRadius: '12px',
      padding: '2px 8px',
      fontSize: '11px',
      fontWeight: '600',
      marginLeft: '0.5rem',
      animation: 'pulse 2s infinite'
    },
    section: {
      padding: '1.5rem',
      borderTop: '1px solid var(--border-color)'
    },
    sectionTitle: {
      color: 'var(--text-primary)',
      fontSize: '14px',
      fontWeight: '600',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      opacity: collapsed ? 0 : 1,
      transition: 'opacity 0.3s ease'
    },
    droneList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    },
    droneCard: {
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '0.75rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    droneHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '0.5rem'
    },
    droneName: {
      color: 'var(--text-primary)',
      fontSize: '12px',
      fontWeight: '600',
      margin: 0
    },
    droneId: {
      color: 'var(--text-secondary)',
      fontSize: '10px',
      margin: 0
    },
    droneStatus: {
      fontSize: '10px',
      fontWeight: '600',
      padding: '2px 6px',
      borderRadius: '4px',
      color: 'white'
    },
    droneInfo: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '10px',
      color: 'var(--text-secondary)'
    },
    progressBar: {
      width: '100%',
      height: '4px',
      backgroundColor: 'var(--border-color)',
      borderRadius: '2px',
      marginTop: '0.5rem',
      overflow: 'hidden'
    },
    progressFill: {
      height: '100%',
      borderRadius: '2px',
      transition: 'width 0.3s ease'
    },
    onlineIndicator: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: '#10B981',
      animation: 'pulse 2s infinite'
    },
    addButton: {
      width: '100%',
      backgroundColor: 'var(--accent-primary)',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      padding: '0.75rem',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '1rem',
      opacity: collapsed ? 0 : 1
    }
  };

  return (
    <>
      <div style={sidebarStyles.sidebar}>
        {/* Collapse Button */}
        <button 
          style={sidebarStyles.collapseButton}
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '→' : '←'}
        </button>

        {/* Main Navigation */}
        <ul style={sidebarStyles.menu}>
          {menuItems.map(item => (
            <li key={item.id}>
              <button
                style={{
                  ...sidebarStyles.menuItem,
                  ...(activeTab === item.id ? sidebarStyles.menuItemActive : {})
                }}
                onClick={() => setActiveTab(item.id)}
                onMouseEnter={(e) => {
                  if (!sidebarStyles.menuItemActive.backgroundColor) {
                    e.target.style.backgroundColor = 'var(--bg-secondary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!sidebarStyles.menuItemActive.backgroundColor) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <span style={sidebarStyles.menuIcon}>{item.icon}</span>
                <span style={sidebarStyles.menuLabel}>{item.label}</span>
                {item.badge && (
                  <span style={item.id === 'control' ? sidebarStyles.liveBadge : sidebarStyles.badge}>
                    {item.badge}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Active Drones Section */}
        {!collapsed && (
          <div style={sidebarStyles.section}>
            <div style={sidebarStyles.sectionTitle}>
              <span>Active Drones</span>
              <div style={sidebarStyles.onlineIndicator}></div>
            </div>
            
            <div style={sidebarStyles.droneList}>
              {activeDrones.map(drone => (
                <div 
                  key={drone.id}
                  style={sidebarStyles.droneCard}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <div style={sidebarStyles.droneHeader}>
                    <div>
                      <p style={sidebarStyles.droneName}>{drone.name}</p>
                      <p style={sidebarStyles.droneId}>{drone.id}</p>
                    </div>
                    <span 
                      style={{
                        ...sidebarStyles.droneStatus,
                        backgroundColor: getStatusColor(drone.status)
                      }}
                    >
                      {drone.status}
                    </span>
                  </div>
                  
                  <div style={sidebarStyles.droneInfo}>
                    <span>{getBatteryIcon(drone.battery)} {drone.battery}%</span>
                    <span>{getSignalIcon(drone.signal)} {drone.signal}</span>
                  </div>
                  
                  <div style={sidebarStyles.progressBar}>
                    <div 
                      style={{
                        ...sidebarStyles.progressFill,
                        width: `${drone.battery}%`,
                        backgroundColor: 
                          drone.battery >= 50 ? '#10B981' :
                          drone.battery >= 25 ? '#F59E0B' : '#EF4444'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <button 
              style={sidebarStyles.addButton}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 230, 168, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              + Launch New Drone
            </button>
          </div>
        )}

        {/* Quick Stats (Collapsed View) */}
        {collapsed && (
          <div style={{ ...sidebarStyles.section, textAlign: 'center' }}>
            <div style={{ fontSize: '24px', marginBottom: '0.5rem' }}>🚁</div>
            <div style={{ 
              color: 'var(--accent-primary)', 
              fontSize: '12px', 
              fontWeight: 'bold' 
            }}>
              {activeDrones.length}
            </div>
            <div style={{ 
              color: 'var(--text-secondary)', 
              fontSize: '10px' 
            }}>
              Active
            </div>
          </div>
        )}
      </div>

      {/* Add CSS animations */}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </>
  );
}

export default Sidebar;