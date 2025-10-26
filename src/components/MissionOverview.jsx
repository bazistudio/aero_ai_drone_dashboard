import React from "react";  
import { useState } from 'react';

function MissionOverview() {
  const [activeDrone, setActiveDrone] = useState('DRN-A3');
  
  // Mock data
  const drones = [
    { id: 'DRN-A3', name: 'Drone A3', status: 'active', eta: '04:20', altitude: 174, speed: 12.4, battery: 85 },
    { id: 'DRN-B1', name: 'Drone B1', status: 'active', eta: '03:45', altitude: 156, speed: 10.2, battery: 92 },
    { id: 'DRN-C2', name: 'Drone C2', status: 'active', eta: '05:10', altitude: 189, speed: 14.1, battery: 78 },
    { id: 'DRN-D4', name: 'Drone D4', status: 'maintenance', eta: 'N/A', altitude: 0, speed: 0, battery: 100 }
  ];

  const telemetryData = {
    altitude: [120, 135, 155, 174, 162, 148, 160, 155, 165, 174],
    speed: [8.2, 9.5, 11.2, 12.4, 10.8, 11.5, 12.1, 11.8, 12.4, 12.0],
    battery: [100, 95, 90, 88, 85, 83, 82, 84, 85, 85]
  };

  const detections = [
    { type: 'Vehicles', count: 12, confidence: 87 },
    { type: 'People', count: 4, confidence: 81 },
    { type: 'Anomalies', count: 3, confidence: 92 }
  ];

  const mediaFeed = [
    { id: 1, type: 'image', time: '2 min ago', drone: 'DRN-A3', preview: '🚗' },
    { id: 2, type: 'video', time: '5 min ago', drone: 'DRN-B1', preview: '👥' },
    { id: 3, type: 'image', time: '8 min ago', drone: 'DRN-A3', preview: '🏢' },
    { id: 4, type: 'image', time: '12 min ago', drone: 'DRN-C2', preview: '🚛' }
  ];

  const styles = {
    container: {
      padding: '2rem',
      marginLeft: '320px',
      minHeight: 'calc(100vh - 80px)',
      backgroundColor: 'var(--bg-primary)'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 400px',
      gap: '2rem',
      marginBottom: '2rem'
    },
    section: {
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: 'var(--shadow)',
      marginBottom: '2rem'
    },
    sectionTitle: {
      color: 'var(--text-primary)',
      fontSize: '1.25rem',
      fontWeight: '600',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    mapContainer: {
      height: '400px',
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-secondary)',
      border: '2px dashed var(--border-color)'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      marginTop: '1rem'
    },
    statCard: {
      backgroundColor: 'var(--bg-secondary)',
      padding: '1rem',
      borderRadius: '8px',
      border: '1px solid var(--border-color)'
    },
    statValue: {
      color: 'var(--text-primary)',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      margin: '0.25rem 0'
    },
    statLabel: {
      color: 'var(--text-secondary)',
      fontSize: '0.875rem',
      margin: 0
    },
    droneCard: {
      backgroundColor: 'var(--bg-secondary)',
      padding: '1rem',
      borderRadius: '8px',
      border: '2px solid var(--border-color)',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    droneCardActive: {
      borderColor: 'var(--accent-primary)',
      backgroundColor: 'var(--bg-tertiary)'
    },
    statusIndicator: {
      display: 'inline-block',
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      marginRight: '0.5rem'
    },
    statusActive: {
      backgroundColor: '#10B981'
    },
    statusMaintenance: {
      backgroundColor: '#6B7280'
    },
    chartContainer: {
      height: '120px',
      marginTop: '1rem',
      position: 'relative'
    },
    chartLine: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '2px',
      backgroundColor: 'var(--border-color)'
    },
    dataPoint: {
      position: 'absolute',
      bottom: 0,
      width: '4px',
      borderRadius: '2px',
      transition: 'all 0.3s ease'
    },
    detectionCard: {
      backgroundColor: 'var(--bg-secondary)',
      padding: '1rem',
      borderRadius: '8px',
      marginBottom: '0.75rem',
      border: '1px solid var(--border-color)'
    },
    confidenceBar: {
      height: '4px',
      backgroundColor: 'var(--border-color)',
      borderRadius: '2px',
      marginTop: '0.5rem',
      overflow: 'hidden'
    },
    confidenceFill: {
      height: '100%',
      borderRadius: '2px'
    },
    mediaGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '1rem',
      marginTop: '1rem'
    },
    mediaCard: {
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: '8px',
      padding: '1rem',
      textAlign: 'center',
      border: '1px solid var(--border-color)',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    mediaPreview: {
      fontSize: '2rem',
      marginBottom: '0.5rem'
    },
    scrollSection: {
      marginTop: '2rem'
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginTop: '2rem'
    },
    metricCard: {
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: 'var(--shadow)'
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return '#10B981';
    if (confidence >= 80) return '#F59E0B';
    return '#EF4444';
  };

  return (
    <div style={styles.container}>
      {/* Main Mission Overview */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>
          Mission Overview
          <span style={{ fontSize: '0.875rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
            Live Tracking • 4 Drones
          </span>
        </h2>
        
        <div style={styles.grid}>
          {/* Map Section */}
          <div>
            <div style={styles.mapContainer}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
                <div>Map Integration Ready</div>
                <div style={{ fontSize: '0.875rem', opacity: 0.7, marginTop: '0.5rem' }}>
                  Connect Mapbox / Leaflet
                </div>
              </div>
            </div>
            
            {/* Drone Stats */}
            <div style={styles.statsGrid}>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Avg Altitude</p>
                <p style={styles.statValue}>174 m</p>
              </div>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Avg Speed</p>
                <p style={styles.statValue}>12.4 m/s</p>
              </div>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Healthy/Total</p>
                <p style={styles.statValue}>3 / 4</p>
              </div>
              <div style={styles.statCard}>
                <p style={styles.statLabel}>Active Missions</p>
                <p style={styles.statValue}>2</p>
              </div>
            </div>
          </div>
          
          {/* Drone Status Sidebar */}
          <div>
            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Active Drones</h3>
            {drones.map(drone => (
              <div 
                key={drone.id}
                style={{
                  ...styles.droneCard,
                  ...(activeDrone === drone.id ? styles.droneCardActive : {})
                }}
                onClick={() => setActiveDrone(drone.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{
                        ...styles.statusIndicator,
                        ...(drone.status === 'active' ? styles.statusActive : styles.statusMaintenance)
                      }}></span>
                      <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                        {drone.name}
                      </span>
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      Status: {drone.status} • ETA: {drone.eta}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                      {drone.battery}%
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                      Battery
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Telemetry */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>
          Live Telemetry - {drones.find(d => d.id === activeDrone)?.name}
          <span style={{ fontSize: '0.875rem', color: 'var(--accent-secondary)', fontWeight: '600' }}>
            Real-time Data
          </span>
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {/* Altitude Chart */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Altitude</span>
              <span style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '600' }}>Live</span>
            </div>
            <div style={styles.chartContainer}>
              {telemetryData.altitude.map((value, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.dataPoint,
                    left: `${(index / (telemetryData.altitude.length - 1)) * 100}%`,
                    height: `${(value / 220) * 100}%`,
                    backgroundColor: 'var(--accent-primary)'
                  }}
                />
              ))}
              <div style={styles.chartLine}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              <span>00:00</span>
              <span>00:50</span>
            </div>
          </div>
          
          {/* Speed Chart */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Speed</span>
              <span style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '600' }}>Live</span>
            </div>
            <div style={styles.chartContainer}>
              {telemetryData.speed.map((value, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.dataPoint,
                    left: `${(index / (telemetryData.speed.length - 1)) * 100}%`,
                    height: `${(value / 16) * 100}%`,
                    backgroundColor: 'var(--accent-secondary)'
                  }}
                />
              ))}
              <div style={styles.chartLine}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              <span>00:00</span>
              <span>00:50</span>
            </div>
          </div>
          
          {/* Battery Chart */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Battery</span>
              <span style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '600' }}>Live</span>
            </div>
            <div style={styles.chartContainer}>
              {telemetryData.battery.map((value, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.dataPoint,
                    left: `${(index / (telemetryData.battery.length - 1)) * 100}%`,
                    height: `${value}%`,
                    backgroundColor: value > 50 ? '#10B981' : value > 25 ? '#F59E0B' : '#EF4444'
                  }}
                />
              ))}
              <div style={styles.chartLine}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              <span>00:00</span>
              <span>00:50</span>
            </div>
          </div>
        </div>
      </div>

      {/* Object Detection & Media Feed */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Object Detection */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>
            Object Detection
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Model v2.1
            </span>
          </h3>
          
          {detections.map((detection, index) => (
            <div key={index} style={styles.detectionCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                  {detection.type}
                </span>
                <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>
                  {detection.count}
                </span>
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                Avg conf: {detection.confidence}%
              </div>
              <div style={styles.confidenceBar}>
                <div 
                  style={{
                    ...styles.confidenceFill,
                    width: `${detection.confidence}%`,
                    backgroundColor: getConfidenceColor(detection.confidence)
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Media Feed */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>
            <span>Media Feed</span>
            <button style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '6px',
              padding: '0.5rem 1rem',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              cursor: 'pointer'
            }}>
              Filter ▼
            </button>
          </div>
          <div style={styles.mediaGrid}>
            {mediaFeed.map(media => (
              <div key={media.id} style={styles.mediaCard}>
                <div style={styles.mediaPreview}>{media.preview}</div>
                <div style={{ color: 'var(--text-primary)', fontSize: '0.875rem', fontWeight: '600' }}>
                  {media.type.toUpperCase()}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                  {media.time}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                  {media.drone}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Down for More Content */}
      <div style={styles.scrollSection}>
        
        {/* Additional Metrics */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Performance Metrics</h3>
          <div style={styles.metricsGrid}>
            <div style={styles.metricCard}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: 'var(--accent-primary)', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem'
                }}>
                  <span style={{ color: 'white', fontWeight: 'bold' }}>📊</span>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Flight Time</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>4.2h</div>
                </div>
              </div>
            </div>

            <div style={styles.metricCard}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: 'var(--accent-secondary)', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem'
                }}>
                  <span style={{ color: 'white', fontWeight: 'bold' }}>🛰️</span>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Coverage Area</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>12.5km²</div>
                </div>
              </div>
            </div>

            <div style={styles.metricCard}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  backgroundColor: '#10B981', 
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem'
                }}>
                  <span style={{ color: 'white', fontWeight: 'bold' }}>✅</span>
                </div>
                <div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Mission Success</div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>94%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Alerts */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Recent Alerts</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { type: 'warning', message: 'Low battery on Drone B1', time: '5 min ago' },
              { type: 'info', message: 'New firmware update available', time: '1 hour ago' },
              { type: 'success', message: 'Mission A3 completed successfully', time: '2 hours ago' }
            ].map((alert, index) => (
              <div key={index} style={{
                padding: '1rem',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 
                    alert.type === 'warning' ? '#F59E0B' :
                    alert.type === 'info' ? '#3B82F6' : '#10B981'
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: 'var(--text-primary)' }}>{alert.message}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{alert.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MissionOverview;