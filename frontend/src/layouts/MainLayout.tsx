import type { ReactNode } from "react";

interface MainLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function MainLayout({
  children,
  currentPage,
  onNavigate,
}: MainLayoutProps) {
  const user = JSON.parse(
    localStorage.getItem("nexus_user") || "{}"
  );

  function logout() {
    localStorage.removeItem("nexus_token");
    localStorage.removeItem("nexus_user");

    window.location.href = "/login";
  }

  const navigation = [
    {
      label: "Dashboard",
      page: "dashboard",
      icon: "⌂",
    },
    {
      label: "Customers",
      page: "customers",
      icon: "👥",
    },
    {
      label: "Products",
      page: "products",
      icon: "📦",
    },
    {
      label: "Stock",
      page: "stock",
      icon: "📊",
    },
    {
      label: "Challans",
      page: "challans",
      icon: "🧾",
    },
  ];

  return (
    <div className="erp-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>NEXUS</h2>
          <span>ERP</span>
        </div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <button
              key={item.page}
              className={
                currentPage === item.page
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() =>
                onNavigate(item.page)
              }
            >
              <span className="nav-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="user-info">
            <strong>
              {user.name || "Administrator"}
            </strong>

            <span>
              {user.role || "ADMIN"}
            </span>
          </div>

          <button
            className="logout-button"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-title">
              NEXUS ERP Management System
            </span>
          </div>

          <div className="topbar-user">
            {user.name || "Administrator"}
          </div>
        </header>

        <section className="content-area">
          {children}
        </section>
      </main>
    </div>
  );
}