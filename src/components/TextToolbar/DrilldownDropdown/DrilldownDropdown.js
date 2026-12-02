import { useState, useRef, useEffect } from 'react'
import styles from './DrilldownDropdown.module.css'

function DrilldownDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [activePanel, setActivePanel] = useState(null) // null | 'account' | 'settings' | 'help'
  const [menuHeight, setMenuHeight] = useState('auto')

  const dropdownRef = useRef(null)
  const mainPanelRef = useRef(null)
  const subPanelRef = useRef(null)

  // Sync container height whenever open state or active panel changes
  useEffect(() => {
    if (!isOpen) {
      return
    }

    const currentEl = activePanel ? subPanelRef.current : mainPanelRef.current
    if (currentEl) {
      setMenuHeight(`${currentEl.offsetHeight}px`)
    }
  }, [isOpen, activePanel])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
        setTimeout(() => setActivePanel(null), 200)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleToggle = () => {
    if (isOpen) {
      setIsOpen(false)
      setTimeout(() => setActivePanel(null), 200)
    } else {
      setIsOpen(true)
    }
  }

  return (
    <div ref={dropdownRef} className={styles.dropdown}>
      {/* Trigger Button */}
      <button onClick={handleToggle} className={styles.triggerBtn}>
        Menu
      </button>

      {/* Dropdown Wrapper */}
      <div className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`} style={{ height: menuHeight }}>
        {/* Sliding Track */}
        <div className={`${styles.track} ${activePanel ? styles.trackSlide : ''}`}>
          
          {/* Level 1: Main List */}
          <div ref={mainPanelRef} className={styles.panel}>
            <button onClick={() => setActivePanel('account')} className={styles.menuItem}>
              <span>Account</span>
              <span className={styles.arrow}>&rarr;</span>
            </button>
            <button onClick={() => setActivePanel('settings')} className={styles.menuItem}>
              <span>Settings</span>
              <span className={styles.arrow}>&rarr;</span>
            </button>
            <button onClick={() => setActivePanel('help')} className={styles.menuItem}>
              <span>Help & Support</span>
              <span className={styles.arrow}>&rarr;</span>
            </button>
          </div>

          {/* Level 2: Active Sub-Panel */}
          <div ref={subPanelRef} className={styles.panel}>
            {activePanel && (
              <>
                <button onClick={() => setActivePanel(null)} className={styles.backBtn}>
                  <span>&larr;</span>
                  <span>Back</span>
                </button>

                {activePanel === 'account' && (
                  <div className={styles.subList}>
                    <button className={styles.menuItem}>Profile</button>
                    <button className={styles.menuItem}>Billing</button>
                  </div>
                )}

                {activePanel === 'settings' && (
                  <div className={styles.subList}>
                    <button className={styles.menuItem}>Notifications</button>
                    <button className={styles.menuItem}>Privacy</button>
                    <button className={styles.menuItem}>Security</button>
                    <button className={styles.menuItem}>Appearance</button>
                  </div>
                )}

                {activePanel === 'help' && (
                  <div className={styles.subList}>
                    <button className={styles.menuItem}>Documentation</button>
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default DrilldownDropdown
