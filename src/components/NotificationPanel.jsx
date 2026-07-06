import { useRef, useEffect } from 'react';
import './NotificationPanel.css';

const typeStyles = {
  critical: { bg: '#FFEBEE', border: '#EF9A9A', dot: '#C62828' },
  warning: { bg: '#FFF3E0', border: '#FFCC80', dot: '#F57C00' },
  info: { bg: '#F5F5F5', border: '#E0E0E0', dot: '#888888' },
};

export default function NotificationPanel({ notifications }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [notifications.length]);

  return (
    <section className="notif-panel" id="notifications">
      <div className="section-header">
        <h2 className="section-title">Activity Feed</h2>
        <span className="notif-panel__count">{notifications.length}</span>
      </div>

      <div className="card notif-panel__card" style={{ padding: 0 }}>
        <div className="notif-panel__list" ref={scrollRef}>
          {notifications.map((n, i) => {
            const style = typeStyles[n.type] || typeStyles.info;
            return (
              <div
                key={n.id}
                className="notif-panel__item"
                style={{
                  borderLeft: `3px solid ${style.dot}`,
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                <div className="notif-panel__item-dot" style={{ background: style.dot }}></div>
                <div className="notif-panel__item-content">
                  <div className="notif-panel__item-header">
                    <span className="notif-panel__item-title">{n.title}</span>
                    <span className="notif-panel__item-time">{n.time}</span>
                  </div>
                  <p className="notif-panel__item-detail">{n.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
