import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

/** 共通レイアウト（サイドバー + メインコンテンツ） */
const Layout: React.FC = () => {
  const navigate = useNavigate();
  const username = authService.getUsername();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>顧客管理システム</h2>
          <div className="sidebar-user">ログイン中: {username}</div>
        </div>
        <nav>
          <NavLink to="/customers" className={({ isActive }) => isActive ? 'active' : ''}>
            顧客一覧
          </NavLink>
          <NavLink to="/industries" className={({ isActive }) => isActive ? 'active' : ''}>
            業種マスタ
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
