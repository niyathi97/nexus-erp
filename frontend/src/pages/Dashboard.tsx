export default function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("nexus_user") || "{}"
  );

  const stats = [
    {
      title: "Customers",
      value: "CRM",
      icon: "👥",
    },
    {
      title: "Products",
      value: "Inventory",
      icon: "📦",
    },
    {
      title: "Stock",
      value: "IN / OUT",
      icon: "📊",
    },
    {
      title: "Challans",
      value: "Sales",
      icon: "🧾",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back, {user.name || "Administrator"}
          </p>
        </div>

        <div className="role-badge">
          {user.role || "ADMIN"}
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div
            className="stat-card"
            key={stat.title}
          >
            <div className="stat-icon">
              {stat.icon}
            </div>

            <div>
              <h3>{stat.title}</h3>
              <p>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h2>NEXUS ERP</h2>

          <p>
            Manage customers, products, inventory
            and sales challans from one place.
          </p>

          <div className="module-list">
            <div>
              <strong>CRM</strong>
              <span>
                Customer management and follow-ups
              </span>
            </div>

            <div>
              <strong>Inventory</strong>
              <span>
                Products and stock movement tracking
              </span>
            </div>

            <div>
              <strong>Sales</strong>
              <span>
                Draft and confirmed challans
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}