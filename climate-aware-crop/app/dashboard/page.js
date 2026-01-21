'use client'

import { useState } from 'react'
import styles from './dashboard.module.css'

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState('dashboard')

  /**
   * NAVIGATION ITEMS
   * Sidebar menu structure
   */
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'fields', label: 'Field Management', icon: '🌾' },
    { id: 'alerts', label: 'Alerts & Notifications', icon: '🔔' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'weather', label: 'Weather Data', icon: '🌤️' },
    { id: 'reports', label: 'Reports', icon: '📋' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ]

  /**
   * STATUS SUMMARY DATA
   * Quick reference metrics displayed in horizontal bar
   */
  const statusSummary = {
    crop: 'Wheat (HD-2967)',
    growthStage: 'Vegetative',
    currentStress: 'Water Stress',
    severity: 'medium', // 'low' | 'medium' | 'high'
    confidence: '87%',
  }

  /**
   * TODAY'S ADVISORY DATA
   * Primary action item with urgency and timing
   */
  const todaysAdvisory = {
    title: "Today's Recommended Action",
    action: 'Increase irrigation frequency to twice daily',
    timing: 'Start immediately, continue for next 3-4 days',
    reason:
      'This water stress alert is based on satellite-derived soil moisture data combined with local weather patterns. The current vegetative growth stage requires consistent moisture levels. Our climate model detected decreasing soil moisture over the past 48 hours, combined with forecasted dry conditions for the next week.',
  }

  /**
   * CROP DETAILS DATA
   * Static field information
   */
  const cropDetails = [
    { label: 'Crop Type', value: 'Wheat (HD-2967)' },
    { label: 'Sowing Date', value: '2025-12-02' },
    { label: 'Days After Sowing', value: '45 days' },
    { label: 'Soil Type', value: 'Loamy Clay' },
    { label: 'Location', value: 'Farm Plot 3B, Punjab Region' },
  ]

  /**
   * STRESS HISTORY TIMELINE
   * 6 historical stress events with severity indicators
   */
  const stressHistory = [
    {
      id: 1,
      date: '2026-01-16',
      stressType: 'Water Stress',
      severity: 'medium',
      description: 'Reduced soil moisture detected in root zone',
    },
    {
      id: 2,
      date: '2026-01-14',
      stressType: 'Temperature Stress',
      severity: 'low',
      description: 'Mild heat exposure during afternoon hours',
    },
    {
      id: 3,
      date: '2026-01-12',
      stressType: 'Water Stress',
      severity: 'low',
      description: 'Slight decrease in soil moisture levels',
    },
    {
      id: 4,
      date: '2026-01-10',
      stressType: 'Nutrient Stress',
      severity: 'low',
      description: 'Minor nitrogen deficiency indicators observed',
    },
    {
      id: 5,
      date: '2026-01-08',
      stressType: 'Water Stress',
      severity: 'medium',
      description: 'Irrigation delay caused temporary water deficit',
    },
    {
      id: 6,
      date: '2026-01-05',
      stressType: 'Temperature Stress',
      severity: 'high',
      description: 'Prolonged heat wave above optimal temperature range',
    },
  ]

  /**
   * Get CSS class for severity color (green/amber/red)
   */
  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'low':
        return styles.severityLow
      case 'medium':
        return styles.severityMedium
      case 'high':
        return styles.severityHigh
      default:
        return styles.severityLow
    }
  }

  return (
    <div className={styles.pageLayout}>
      {/* LEFT SIDEBAR NAVIGATION */}
      <aside className={styles.sidebar}>
        {/* Logo Section */}
        <div className={styles.logoSection}>
          <div className={styles.logoIcon}>CS</div>
          <div className={styles.logoText}>Crop Stress Monitor</div>
        </div>

        {/* Navigation Menu */}
        <nav className={styles.navMenu}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeNav === item.id ? styles.navItemActive : ''}`}
              onClick={() => setActiveNav(item.id)}
            >
              <span className={styles.navLabel}>{item.label}</span>
              {activeNav === item.id && <div className={styles.navIndicator}></div>}
            </button>
          ))}
        </nav>

        {/* User Info Footer */}
        <div className={styles.sidebarFooter}>
          <div className={styles.userAvatar}>A</div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>Admin User</div>
            <div className={styles.userRole}>Farm Manager</div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className={styles.mainContent}>
        {/* SECTION 1: PAGE HEADER */}
        <header className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Crop Stress Dashboard</h1>
          <p className={styles.pageSubtitle}>
            Real-time monitoring and climate-informed stress assessment for precision agriculture
          </p>
        </header>

        {/* SECTION 2: STATUS SUMMARY BAR */}
        {/* Horizontal card showing 6 key metrics with vertical dividers */}
        <div className={styles.statusSummaryBar}>
          <div className={styles.statusItem}>
            <div className={styles.statusLabel}>Crop</div>
            <div className={styles.statusValue}>{statusSummary.crop}</div>
          </div>

          <div className={styles.statusDivider}></div>

          <div className={styles.statusItem}>
            <div className={styles.statusLabel}>Growth Stage</div>
            <div className={styles.statusValue}>{statusSummary.growthStage}</div>
          </div>

          <div className={styles.statusDivider}></div>

          <div className={styles.statusItem}>
            <div className={styles.statusLabel}>Current Stress</div>
            <div className={styles.statusValue}>{statusSummary.currentStress}</div>
          </div>

          <div className={styles.statusDivider}></div>

          <div className={styles.statusItem}>
            <div className={styles.statusLabel}>Severity</div>
            <div className={`${styles.statusValue} ${styles.statusValueWithDot}`}>
              <span className={`${styles.severityDot} ${getSeverityClass(statusSummary.severity)}`}></span>
              <span>{statusSummary.severity.charAt(0).toUpperCase() + statusSummary.severity.slice(1)}</span>
            </div>
          </div>

          <div className={styles.statusDivider}></div>

          <div className={styles.statusItem}>
            <div className={styles.statusLabel}>Confidence</div>
            <div className={styles.statusValue}>{statusSummary.confidence}</div>
          </div>
        </div>

        {/* SECTION 3: TODAY'S ADVISORY (PRIMARY HIGHLIGHTED CARD) */}
        <section className={styles.advisorySection}>
          <div className={styles.advisoryCard}>
            <h2 className={styles.advisoryTitle}>{todaysAdvisory.title}</h2>
            <div className={styles.advisoryAction}>{todaysAdvisory.action}</div>
            <div className={styles.advisoryTiming}>
              <span className={styles.timingLabel}>Timing:</span> {todaysAdvisory.timing}
            </div>
            <div className={styles.advisoryDivider}></div>
            <div className={styles.advisoryReason}>{todaysAdvisory.reason}</div>
          </div>
        </section>

        {/* SECTION 4: CROP DETAILS (Standard Card) */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Crop Details</h2>
          <div className={styles.card}>
            <div className={styles.detailsList}>
              {cropDetails.map((detail, index) => (
                <div
                  key={index}
                  className={`${styles.detailRow} ${index !== cropDetails.length - 1 ? styles.detailRowBorder : ''}`}
                >
                  <div className={styles.detailLabel}>{detail.label}</div>
                  <div className={styles.detailValue}>{detail.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: STRESS HISTORY (Timeline Card) */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Stress History</h2>
          <div className={styles.card}>
            <div className={styles.timelineContainer}>
              {stressHistory.map((event) => (
                <div key={event.id} className={styles.timelineEvent}>
                  {/* Marker column: colored dot with vertical line */}
                  <div className={styles.timelineMarker}>
                    <div className={`${styles.timelineDot} ${getSeverityClass(event.severity)}`}></div>
                    {event.id < stressHistory.length && <div className={styles.timelineLine}></div>}
                  </div>

                  {/* Content column: date, stress type, description */}
                  <div className={styles.timelineContent}>
                    <div className={styles.timelineHeader}>
                      <span className={styles.timelineDate}>{event.date}</span>
                      <span className={`${styles.timelineSeverity} ${getSeverityClass(event.severity)}`}>
                        {event.severity.charAt(0).toUpperCase() + event.severity.slice(1)}
                      </span>
                    </div>
                    <div className={styles.timelineStressType}>{event.stressType}</div>
                    <div className={styles.timelineDescription}>{event.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: EXPLAINABILITY NOTE (Minimal Card) */}
        <section className={styles.section}>
          <div className={styles.explainabilityCard}>
            <h3 className={styles.explainabilityTitle}>Why this alert was generated</h3>
            <p className={styles.explainabilityText}>
              This water stress alert is based on satellite-derived soil moisture data combined with local weather patterns.
              The current vegetative growth stage requires consistent moisture levels. Our climate model detected decreasing
              soil moisture over the past 48 hours, combined with forecasted dry conditions for the next week.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
