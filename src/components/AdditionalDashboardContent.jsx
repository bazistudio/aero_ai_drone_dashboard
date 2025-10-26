import React from 'react';
import { useState } from 'react';



function AdditionalDashboardContent() {
  const [activeAI, setActiveAI] = useState(true);
  const [manualOverride, setManualOverride] = useState(false);
  const [emergencyProtocol, setEmergencyProtocol] = useState('standby');

  // Inspection Missions Data
  const inspectionMissions = [
    { id: 1, icon: '🖼️', title: 'Inspection — Tower A', tags: ['structure', 'anomaly'], status: 'Open' },
    { id: 2, icon: '▶', title: 'Crop Survey', tags: ['agri'], status: 'Open' },
    { id: 3, icon: '🖼️', title: 'Thermal — Roof', tags: ['thermal', 'heat'], status: 'Open' },
    { id: 4, icon: '▶', title: 'Traffic Flow', tags: ['traffic'], status: 'Open' }
  ];

  // Notifications Data
  const notifications = [
    { time: '11:39', message: 'Drone A3 entered geofence', type: 'info' },
    { time: '11:40', message: 'Battery drop: 82%', type: 'warning' },
    { time: '11:41', message: 'Object detection: possible vehicle', type: 'success' },
    { time: '11:42', message: 'Autopilot engaged', type: 'info' }
  ];

  const styles = {
    container: {
      padding: '2rem',
      marginLeft: '320px',
      backgroundColor: 'var(--bg-primary)'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: '2rem',
      marginBottom: '2rem'
    },
    section: {
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: 'var(--shadow)'
    },
    sectionTitle: {
      color: 'var(--text-primary)',
      fontSize: '1.25rem',
      fontWeight: '600',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    missionCard: {
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    missionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      marginBottom: '0.75rem'
    },
    missionIcon: {
      fontSize: '1.25rem',
      width: '32px',
      height: '32px',
      backgroundColor: 'var(--accent-primary)',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    missionTitle: {
      color: 'var(--text-primary)',
      fontWeight: '600',
      flex: 1,
      margin: 0
    },
    missionStatus: {
      color: 'var(--accent-primary)',
      fontSize: '0.875rem',
      fontWeight: '600',
      padding: '0.25rem 0.75rem',
      backgroundColor: 'rgba(0, 230, 168, 0.1)',
      borderRadius: '12px'
    },
    tags: {
      display: 'flex',
      gap: '0.5rem',
      flexWrap: 'wrap'
    },
    tag: {
      color: 'var(--text-secondary)',
      fontSize: '0.75rem',
      padding: '0.25rem 0.5rem',
      backgroundColor: 'var(--bg-tertiary)',
      borderRadius: '4px'
    },
    controlCard: {
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '1.25rem',
      marginBottom: '1rem'
    },
    controlHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1rem'
    },
    controlTitle: {
      color: 'var(--text-primary)',
      fontWeight: '600',
      margin: 0
    },
    controlDescription: {
      color: 'var(--text-secondary)',
      fontSize: '0.875rem',
      margin: '0.5rem 0'
    },
    toggleSwitch: {
      position: 'relative',
      display: 'inline-block',
      width: '50px',
      height: '24px'
    },
    toggleSlider: {
      position: 'absolute',
      cursor: 'pointer',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'var(--border-color)',
      transition: '0.3s',
      borderRadius: '24px'
    },
    toggleSliderActive: {
      backgroundColor: 'var(--accent-primary)'
    },
    toggleKnob: {
      position: 'absolute',
      content: '""',
      height: '18px',
      width: '18px',
      left: '3px',
      bottom: '3px',
      backgroundColor: 'white',
      transition: '0.3s',
      borderRadius: '50%'
    },
    toggleKnobActive: {
      transform: 'translateX(26px)'
    },
    emergencyButtons: {
      display: 'flex',
      gap: '0.75rem',
      marginTop: '1rem'
    },
    emergencyButton: {
      flex: 1,
      padding: '0.75rem',
      border: '1px solid var(--border-color)',
      borderRadius: '6px',
      backgroundColor: 'var(--bg-tertiary)',
      color: 'var(--text-primary)',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '0.875rem',
      fontWeight: '600'
    },
    emergencyButtonActive: {
      backgroundColor: 'var(--accent-primary)',
      color: 'white',
      borderColor: 'var(--accent-primary)'
    },
    commandButtons: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
      marginTop: '1.5rem'
    },
    commandButton: {
      padding: '1rem',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: 'var(--accent-secondary)',
      color: 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontSize: '0.875rem',
      fontWeight: '600'
    },
    notificationItem: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '1rem',
      padding: '1rem',
      borderBottom: '1px solid var(--border-color)',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    notificationTime: {
      color: 'var(--text-secondary)',
      fontSize: '0.875rem',
      fontWeight: '600',
      minWidth: '60px'
    },
    notificationMessage: {
      color: 'var(--text-primary)',
      flex: 1,
      margin: 0,
      fontSize: '0.875rem'
    },
    notificationDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      marginTop: '0.25rem',
      flexShrink: 0
    },
    operatorCard: {
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: '8px',
      padding: '1.5rem',
      textAlign: 'center'
    },
    avatar: {
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      margin: '0 auto 1rem',
      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: 'white'
    },
    operatorName: {
      color: 'var(--text-primary)',
      fontSize: '1.125rem',
      fontWeight: '600',
      margin: '0.5rem 0'
    },
    operatorRole: {
      color: 'var(--text-secondary)',
      fontSize: '0.875rem',
      margin: 0
    },
    statusIndicator: {
      display: 'inline-block',
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: '#10B981',
      marginRight: '0.5rem',
      animation: 'pulse 2s infinite'
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'info': return '#3B82F6';
      case 'warning': return '#F59E0B';
      case 'success': return '#10B981';
      default: return '#6B7280';
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {/* Inspection Missions */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Active Missions</h3>
          {inspectionMissions.map(mission => (
            <div 
              key={mission.id}
              style={styles.missionCard}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              <div style={styles.missionHeader}>
                <div style={styles.missionIcon}>
                  {mission.icon}
                </div>
                <p style={styles.missionTitle}>{mission.title}</p>
                <span style={styles.missionStatus}>{mission.status}</span>
              </div>
              <div style={styles.tags}>
                {mission.tags.map((tag, index) => (
                  <span key={index} style={styles.tag}>#{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Control Center */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Control Center</h3>
          
          {/* Manual / Auto Toggle */}
          <div style={styles.controlCard}>
            <div style={styles.controlHeader}>
              <span style={styles.controlTitle}>Manual / Auto</span>
              <label style={styles.toggleSwitch}>
                <input 
                  type="checkbox" 
                  checked={activeAI}
                  onChange={(e) => setActiveAI(e.target.checked)}
                  style={{ display: 'none' }}
                />
                <span style={{
                  ...styles.toggleSlider,
                  ...(activeAI ? styles.toggleSliderActive : {})
                }}>
                  <span style={{
                    ...styles.toggleKnob,
                    ...(activeAI ? styles.toggleKnobActive : {})
                  }} />
                </span>
              </label>
            </div>
            <p style={styles.controlDescription}>
              AI Assist: Object detection & path optimization
            </p>
            <div style={{ 
              color: activeAI ? 'var(--accent-primary)' : 'var(--text-secondary)', 
              fontSize: '0.875rem',
              fontWeight: '600'
            }}>
              {activeAI ? 'On' : 'Off'}
            </div>
          </div>

          {/* Manual Override */}
          <div style={styles.controlCard}>
            <div style={styles.controlHeader}>
              <span style={styles.controlTitle}>Manual Override</span>
              <label style={styles.toggleSwitch}>
                <input 
                  type="checkbox" 
                  checked={manualOverride}
                  onChange={(e) => setManualOverride(e.target.checked)}
                  style={{ display: 'none' }}
                />
                <span style={{
                  ...styles.toggleSlider,
                  ...(manualOverride ? styles.toggleSliderActive : {})
                }}>
                  <span style={{
                    ...styles.toggleKnob,
                    ...(manualOverride ? styles.toggleKnobActive : {})
                  }} />
                </span>
              </label>
            </div>
            <p style={styles.controlDescription}>
              Take direct control of selected drone
            </p>
            <div style={{ 
              color: manualOverride ? '#EF4444' : 'var(--text-secondary)', 
              fontSize: '0.875rem',
              fontWeight: '600'
            }}>
              {manualOverride ? 'Enabled' : 'Disabled'}
            </div>
          </div>

          {/* Emergency Protocol */}
          <div style={styles.controlCard}>
            <div style={styles.controlHeader}>
              <span style={styles.controlTitle}>Emergency Protocol</span>
            </div>
            <p style={styles.controlDescription}>
              Return-to-base / immediate land
            </p>
            <div style={styles.emergencyButtons}>
              {['Standby', 'Return', 'Land'].map(protocol => (
                <button
                  key={protocol}
                  style={{
                    ...styles.emergencyButton,
                    ...(emergencyProtocol === protocol.toLowerCase() ? styles.emergencyButtonActive : {})
                  }}
                  onClick={() => setEmergencyProtocol(protocol.toLowerCase())}
                >
                  {protocol}
                </button>
              ))}
            </div>
          </div>

          {/* Command Buttons */}
          <div style={styles.commandButtons}>
            <button 
              style={styles.commandButton}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(47, 128, 237, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Send Command
            </button>
            <button 
              style={{
                ...styles.commandButton,
                backgroundColor: 'var(--accent-primary)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 12px rgba(0, 230, 168, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }}
            >
              Take Snapshot
            </button>
          </div>
        </div>

        {/* Notifications & Operator */}
        <div>
          {/* Notifications */}
          <div style={{ ...styles.section, marginBottom: '2rem' }}>
            <div style={styles.sectionTitle}>
              <span>Notifications & Logs</span>
              <button style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                padding: '0.5rem 1rem',
                color: 'var(--text-primary)',
                fontSize: '0.875rem',
                cursor: 'pointer'
              }}>
                All ▼
              </button>
            </div>
            
            <div>
              {notifications.map((notification, index) => (
                <div key={index} style={styles.notificationItem}>
                  <div style={styles.notificationTime}>{notification.time}</div>
                  <div style={styles.notificationDot} style={{
                    backgroundColor: getNotificationColor(notification.type)
                  }} />
                  <p style={styles.notificationMessage}>{notification.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Operator Card */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Operator</h3>
            <div style={styles.operatorCard}>
              <div style={styles.avatar}>
                JD
              </div>
              <p style={styles.operatorName}>John Drone</p>
              <p style={styles.operatorRole}>Aero AI</p>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: '1rem',
                color: 'var(--text-secondary)',
                fontSize: '0.875rem'
              }}>
                <span style={styles.statusIndicator}></span>
                Online • Active
              </div>
            </div>
          </div>
        </div>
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
    </div>
  );
}

export default AdditionalDashboardContent;