import React from 'react';

export default function DashboardCard({ label, value, icon, bgColor, iconBg, iconColor, footerIcon, footerText, footerColor }) {
  return (
    <div className="stat-card">
      <div className="stat-card-bg" style={{ background: bgColor }} />
      <div className="stat-card-header">
        <div>
          <p className="stat-label">{label}</p>
          <h3 className="stat-value">{value}</h3>
        </div>
        <div
          className="stat-icon"
          style={{ background: iconBg, color: iconColor }}
        >
          {icon}
        </div>
      </div>
      <div className="stat-footer" style={{ color: footerColor || '#444653' }}>
        <span className="icon" style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px', color: footerColor || '#444653' }}>
          {footerIcon}
        </span>
        <span style={{ fontSize: '12px', fontWeight: 500 }}>{footerText}</span>
      </div>
    </div>
  );
}
