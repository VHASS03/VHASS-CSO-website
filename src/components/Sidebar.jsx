import { useState, useEffect } from 'react';
import './Sidebar.css';

const navItems = [
  { id: 'sos', label: 'Emergency SOS', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M9 5v4M9 11.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  { id: 'operations', label: 'Operations', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="11" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="2" y="11" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="11" y="11" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: 'incidents', label: 'Incidents', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l7 13H2L9 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M9 7v3M9 12.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { id: 'outpass', label: 'Outpass', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3" y="2" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M7 6h4M7 9h4M7 12h2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg> },
  { id: 'deployment', label: 'Deployment', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="5" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M3 16c0-3.5 2.5-6 6-6s6 2.5 6 6" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: 'campus-status', label: 'Campus Status', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="8" width="4" height="8" stroke="currentColor" strokeWidth="1.5"/><rect x="7" y="4" width="4" height="12" stroke="currentColor" strokeWidth="1.5"/><rect x="12" y="2" width="4" height="14" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: 'campus-map', label: 'Campus Map', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M1 4l5-2 6 2 5-2v12l-5 2-6-2-5 2V4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="M6 2v12M12 4v12" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: 'notifications', label: 'Activity Feed', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2a5 5 0 00-5 5v3l-1.5 2.5c-.3.5.1 1 .6 1h11.8c.5 0 .9-.5.6-1L14 10V7a5 5 0 00-5-5z" stroke="currentColor" strokeWidth="1.5"/><path d="M7 14.5a2 2 0 004 0" stroke="currentColor" strokeWidth="1.5"/></svg> },
  { id: 'recent-incidents', label: 'Recent Incidents', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M9 5v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg> },
  { id: 'analytics', label: 'Analytics', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 16l4-6 3 3 4-7 3 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { id: 'quick-actions', label: 'Quick Actions', icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M10 2L4 10h5l-1 6 6-8h-5l1-6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg> },
];

export default function Sidebar({ sosActive }) {
  const [activeSection, setActiveSection] = useState('sos');
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(n => document.getElementById(n.id)).filter(Boolean);
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__top">
        <button className="sidebar__toggle" onClick={() => setCollapsed(!collapsed)} title={collapsed ? 'Expand' : 'Collapse'}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d={collapsed ? "M6 4l6 5-6 5" : "M12 4l-6 5 6 5"} stroke="#999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <nav className="sidebar__nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`sidebar__item ${activeSection === item.id ? 'sidebar__item--active' : ''} ${item.id === 'sos' && sosActive ? 'sidebar__item--sos' : ''}`}
            onClick={() => scrollTo(item.id)}
            title={collapsed ? item.label : undefined}
          >
            <span className="sidebar__item-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar__item-label">{item.label}</span>}
            {item.id === 'sos' && sosActive && (
              <span className="sidebar__sos-dot"></span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar__footer">
        {!collapsed && (
          <div className="sidebar__version">
            VHASS v2.0
          </div>
        )}
      </div>
    </aside>
  );
}
