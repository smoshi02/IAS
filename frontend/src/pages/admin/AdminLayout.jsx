import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import { IconLogoMark, IconDashboard, IconUsers, IconActivity, IconBeaker, IconLogout, IconSearch } from '../../components/Icons';
import '../../styles/admin.css';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState('');

  const titles = {
    '/admin/dashboard': 'Dashboard',
    '/admin/users': 'User Management',
    '/admin/login-activity': 'Login Activity',
    '/admin/dummy-accounts': 'Dummy Accounts',
  };
  const pageTitle = titles[location.pathname] || 'Admin';
  const navPaths = Object.keys(titles);
  const activeIndex = navPaths.findIndex((p) => location.pathname.startsWith(p));

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/admin/users?q=${encodeURIComponent(q)}` : '/admin/users');
  };

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch (e) { /* ignore */ }
    logout();
    navigate('/admin/login');
  };

  const fullName = `${user?.first_name || ''} ${user?.last_name || ''}`.trim() || 'Administrator';
  const initials = fullName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className={`admin-shell${collapsed ? ' is-collapsed' : ''}`}>
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <IconLogoMark />
          <div>
            <strong>Phishbook</strong>
            <span>Administration</span>
          </div>
        </div>

        <nav style={{ '--i': Math.max(0, activeIndex) }}>
          <span className={`nav-indicator${activeIndex < 0 ? ' is-hidden' : ''}`} aria-hidden="true" />
          <NavLink to="/admin/dashboard"><IconDashboard /><span>Dashboard</span></NavLink>
          <NavLink to="/admin/users"><IconUsers /><span>User Management</span></NavLink>
          <NavLink to="/admin/login-activity"><IconActivity /><span>Login Activity</span></NavLink>
          <NavLink to="/admin/dummy-accounts"><IconBeaker /><span>Dummy Accounts</span></NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <button type="button" onClick={handleLogout}><IconLogout /><span>Sign out</span></button>
          <p>Phishbook Admin Dashboard<br />Academic use only</p>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-btn"
            aria-label="Toggle sidebar"
            onClick={() => setCollapsed((c) => !c)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h10M4 17h16" />
            </svg>
          </button>
          <h2 className="admin-topbar-title">{pageTitle}</h2>

          <form className="admin-topsearch" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="Search users..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" aria-label="Search users"><IconSearch /></button>
          </form>

          <div className="admin-topuser">
            <span className="admin-avatar">{initials}</span>
            <div>
              <strong>{fullName}</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet key={location.search} />
        </main>
      </div>
    </div>
  );
}