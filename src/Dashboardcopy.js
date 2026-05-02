import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Pis.css";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED = 72;
const MOBILE_BREAKPOINT = 768;
const PAGE_SIZE = 10;

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(
    window.innerWidth >= MOBILE_BREAKPOINT
  );
  const [isMobile, setIsMobile] = useState(
    window.innerWidth < MOBILE_BREAKPOINT
  );

  // Table state
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  // Responsive handler
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < MOBILE_BREAKPOINT;
      setIsMobile(mobile);
      setSidebarOpen(!mobile); // auto open on desktop, auto close on mobile
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Pagination logic
  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const pagedData = data.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSidebarToggle = () => setSidebarOpen((open) => !open);
  const handleOverlayClick = () => setSidebarOpen(false);
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  // Table columns: try to infer from first data row
  const columns = pagedData.length > 0 ? Object.keys(pagedData[0]) : [];

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Sidebar */}
      <nav
        className={`sidebar bg-dark text-white p-3 position-fixed h-100 ${
          sidebarOpen ? "open" : ""
        }`}
        style={{
          width: isMobile
            ? sidebarOpen
              ? SIDEBAR_WIDTH
              : 0
            : sidebarOpen
            ? SIDEBAR_WIDTH
            : SIDEBAR_COLLAPSED,
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 1040,
          overflowX: "hidden",
          transition: "width 0.3s, left 0.3s",
          boxShadow:
            sidebarOpen && isMobile ? "2px 0 8px rgba(0,0,0,0.2)" : undefined,
        }}
      >
        {/* Sidebar Title */}
        <div className="w-100 mb-3 d-flex align-items-center justify-content-center sidebar-title-area">
          <span className="fw-bold sidebar-title">Admin Panel</span>
        </div>
        <div className="d-flex flex-column align-items-center align-items-md-start w-100">
          <button
            className="btn btn-link text-white mb-3 d-md-none align-self-end sidebar-close-btn"
            onClick={handleSidebarToggle}
            aria-label="Toggle sidebar"
            style={{ display: isMobile ? "block" : "none" }}
          >
            <i className="fas fa-times"></i>
          </button>
          <a
            href="#"
            className="mb-3 d-flex align-items-center text-white text-decoration-none w-100 justify-content-center justify-content-md-start sidebar-admin-area"
          >
            <i className="fas fa-user-shield sidebar-admin-icon me-2"></i>
            {!isMobile && sidebarOpen && (
              <span className="fw-bold sidebar-admin-text">Admin</span>
            )}
          </a>
          {/* MENU Title */}
          <div
            className="w-100 mb-2 px-2 sidebar-menu-title-area"
            style={{
              opacity: !isMobile && sidebarOpen ? 1 : 0,
              height: 24,
              transition: "opacity 0.2s",
            }}
          >
            <span className="text-uppercase text-secondary small fw-bold sidebar-menu-title">
              Menu
            </span>
          </div>
          <ul className="nav nav-pills flex-column w-100 sidebar-menu-list">
            <li className="nav-item mb-2">
              <a
                href="#"
                className="nav-link text-white d-flex align-items-center sidebar-menu-link"
                style={{ minHeight: 44 }}
              >
                <i className="fas fa-tachometer-alt sidebar-menu-icon me-2"></i>
                {!isMobile && sidebarOpen && (
                  <span className="sidebar-menu-text">Dashboard</span>
                )}
              </a>
            </li>
            <li className="nav-item mb-2">
              <a
                href="#"
                className="nav-link text-white d-flex align-items-center sidebar-menu-link"
                style={{ minHeight: 44 }}
              >
                <i className="fas fa-users sidebar-menu-icon me-2"></i>
                {!isMobile && sidebarOpen && (
                  <span className="sidebar-menu-text">Users</span>
                )}
              </a>
            </li>
            <li className="nav-item mb-2">
              <a
                href="#"
                className="nav-link text-white d-flex align-items-center sidebar-menu-link"
                style={{ minHeight: 44 }}
              >
                <i className="fas fa-cogs sidebar-menu-icon me-2"></i>
                {!isMobile && sidebarOpen && (
                  <span className="sidebar-menu-text">Settings</span>
                )}
              </a>
            </li>
            <li className="nav-item mt-4">
              <a
                href="#"
                className="nav-link text-white d-flex align-items-center sidebar-menu-link"
                style={{ minHeight: 44 }}
              >
                <i className="fas fa-sign-out-alt sidebar-menu-icon me-2"></i>
                {!isMobile && sidebarOpen && (
                  <span className="sidebar-menu-text">Logout</span>
                )}
              </a>
            </li>
          </ul>
        </div>
      </nav>
      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div
          onClick={handleOverlayClick}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            zIndex: 1039,
          }}
        />
      )}
      {/* Main Content */}
      <div
        className="main-content"
        style={{
          marginLeft: isMobile
            ? 0
            : sidebarOpen
            ? SIDEBAR_WIDTH
            : SIDEBAR_COLLAPSED,
          transition: "margin-left 0.3s",
          minHeight: "100vh",
        }}
      >
        {/* Header */}
        <header
          className="d-flex justify-content-between align-items-center p-3 bg-light border-bottom sticky-top"
          style={{ minHeight: 60 }}
        >
          <button
            className="btn btn-link d-md-none text-dark"
            onClick={handleSidebarToggle}
            aria-label="Toggle sidebar"
            style={{ display: isMobile ? "block" : "none" }}
          >
            <i className="fas fa-bars"></i>
          </button>
          <h4 className="mb-0">Admin Dashboard</h4>
          <div className="d-flex align-items-center">
            <i className="fas fa-user-circle fa-2x me-2 text-secondary"></i>
            <span className="fw-semibold">Admin User</span>
          </div>
        </header>
        {/* Main Content Area */}
        <main className="p-4" style={{ minHeight: "calc(100vh - 60px)" }}>
          <div className="container-fluid">
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="card-title">Welcome, Admin!</h5>
                <p className="card-text">
                  This is your dashboard. Use the sidebar to navigate between
                  different sections.
                </p>
              </div>
            </div>
            {/* Data Table */}
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title mb-3">Data Table</h5>
              </div>
            </div>
          </div>
        </main>
      </div>
      {/* Minimal responsive CSS for sidebar */}
      <style>{`
        .sidebar-title {
          font-size: 1.3rem;
        }
        .sidebar-admin-icon {
          font-size: 2rem;
        }
        .sidebar-menu-icon {
          font-size: 1.3rem;
        }
        .sidebar-menu-link {
          font-size: 1rem;
          padding-top: 0.5rem;
          padding-bottom: 0.5rem;
        }
        .sidebar-menu-title {
          font-size: 0.85rem;
        }
        @media (max-width: 767.98px) {
          .sidebar-title {
            font-size: 1.05rem;
          }
          .sidebar-admin-icon {
            font-size: 1.3rem;
          }
          .sidebar-admin-text {
            font-size: 1rem;
          }
          .sidebar-menu-title {
            font-size: 0.75rem;
          }
          .sidebar-menu-link {
            font-size: 0.95rem;
            padding-top: 0.35rem;
            padding-bottom: 0.35rem;
          }
          .sidebar-menu-icon {
            font-size: 1.05rem;
          }
          .sidebar-title-area, .sidebar-admin-area, .sidebar-menu-title-area {
            min-height: 36px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
