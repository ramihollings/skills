// ══════════════════════════════════════════════════════════════
// React Dashboard Shell — Admin Layout Template
// ══════════════════════════════════════════════════════════════

import React, { useState } from 'react';

export default function AdminDashboard({ children, sidebarNav, user }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F9FAFB' }}>
      {/* Sidebar */}
      <aside style={{
        width: 260, flexShrink: 0, background: '#fff',
        borderRight: '1px solid #E5E7EB', position: 'fixed',
        top: 0, left: 0, height: '100vh', overflowY: 'auto',
        zIndex: 1020, transform: sidebarOpen ? 'translateX(0)' : undefined,
      }}>
        {/* Logo */}
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: 28, height: 28, background: '#6366F1', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" fill="none" stroke="#fff" strokeWidth="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.125rem', color: '#6366F1' }}>{user?.brand || 'Dashboard'}</span>
        </div>
        {/* Nav */}
        <nav style={{ padding: '0.75rem 0' }}>
          <div style={{ padding: '0.5rem 0.75rem 0.25rem', fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6B7280' }}>Main</div>
          {sidebarNav || (
            <>
              <SidebarItem href="/dashboard" icon="home" label="Dashboard" active />
              <SidebarItem href="/users" icon="users" label="Users" />
              <SidebarItem href="/analytics" icon="chart" label="Analytics" />
              <SidebarItem href="/reports" icon="document" label="Reports" />
            </>
          )}
        </nav>
        {/* User */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem 1.5rem', borderTop: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 36, height: 36, background: '#6366F1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.875rem' }}>
            {user?.initials || 'RU'}
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#111827' }}>{user?.name || 'Admin User'}</div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{user?.role || 'Administrator'}</div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1015 }}
          onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      {/* Main */}
      <div style={{ flex: 1, marginLeft: 260 }}>
        {/* Topbar */}
        <header style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '0.875rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 1010 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={() => setSidebarOpen(true)}
              style={{ display: 'none', padding: '0.5rem', border: '1px solid #E5E7EB', borderRadius: '0.5rem', background: 'transparent', cursor: 'pointer' }}
              className="d-lg-none"
              aria-label="Open sidebar"
            >
              <svg width="18" height="18" fill="none" stroke="#374151" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
            {/* Search */}
            <div style={{ position: 'relative' }}>
              <svg style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              <input type="search" placeholder="Search..." aria-label="Search"
                style={{ paddingLeft: '2.25rem', border: '1px solid #E5E7EB', borderRadius: '0.5rem', fontSize: '0.875rem', width: 280, padding: '0.5rem 0.75rem', background: '#F9FAFB', outline: 'none' }} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button style={{ position: 'relative', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'transparent', borderRadius: '0.5rem', cursor: 'pointer', color: '#6B7280' }} aria-label="Notifications">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: '#EF4444', borderRadius: '50%', border: '2px solid #fff' }} />
            </button>
            <div style={{ width: 32, height: 32, background: '#6366F1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.75rem' }}>
              {user?.initials || 'RU'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ padding: '1.5rem' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

export function SidebarItem({ href, label, icon, active = false }) {
  const icons = {
    home: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
    users: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>,
    chart: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
    document: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  };

  return (
    <a href={href} style={{
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.625rem 1.5rem', fontSize: '0.875rem', fontWeight: 500,
      color: active ? '#6366F1' : '#6B7280',
      background: active ? '#EEF2FF' : 'transparent',
      borderLeft: `3px solid ${active ? '#6366F1' : 'transparent'}`,
      textDecoration: 'none', transition: 'all 0.15s',
    }}>
      <span style={{ width: 16, height: 16, flexShrink: 0 }}>{icons[icon]}</span>
      {label}
    </a>
  );
}

export function KPICard({ label, value, delta, context }) {
  const isUp = delta?.startsWith('+');
  return (
    <div style={{ background: '#fff', border: '1px solid #E5E7EB', borderRadius: '0.75rem', padding: '1.25rem', transition: 'box-shadow 0.15s' }}>
      <div style={{ fontSize: '0.8125rem', color: '#6B7280', fontWeight: 500, marginBottom: '0.5rem' }}>{label}</div>
      <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#111827', lineHeight: 1, marginBottom: '0.5rem' }}>{value}</div>
      {delta && (
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
          fontSize: '0.75rem', fontWeight: 600, padding: '0.125rem 0.5rem',
          borderRadius: '9999px',
          background: isUp ? '#ECFDF5' : '#FEF2F2',
          color: isUp ? '#059669' : '#DC2626',
        }}>
          {delta}
        </span>
      )}
      {context && <div style={{ fontSize: '0.6875rem', color: '#9CA3AF', marginTop: '0.25rem' }}>{context}</div>}
    </div>
  );
}