
import React, { useState } from "react";
import "./App.css";
import {
  LayoutDashboard, Users, UserPlus, BarChart3,
  Settings, Bell, Search, Pencil, Trash2, Plus,
  DollarSign, TrendingUp, Activity, X,
  CalendarDays, ArrowUpRight, ShoppingBag
} from "lucide-react";

function App() {
  const [page, setPage] = useState("Dashboard");

  const [customers, setCustomers] = useState([
    { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9876543210" },
    { id: 2, name: "Priya Verma", email: "priya@gmail.com", phone: "9876543211" },
    { id: 3, name: "Aman Kumar", email: "aman@gmail.com", phone: "9876543212" }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "", email: "", phone: ""
  });

  const menu = [
    ["Dashboard", LayoutDashboard],
    ["Customers", Users],
    ["Leads", UserPlus],
    ["Reports", BarChart3],
    ["Settings", Settings]
  ];

  function openAddForm() {
    setEditId(null);
    setForm({ name: "", email: "", phone: "" });
    setShowForm(true);
  }

  function openEditForm(c) {
    setEditId(c.id);
    setForm({
      name: c.name,
      email: c.email,
      phone: c.phone
    });
    setShowForm(true);
  }

  function saveCustomer(e) {
    e.preventDefault();

    if (editId) {
      setCustomers(customers.map(c =>
        c.id === editId ? { ...c, ...form } : c
      ));
    } else {
      setCustomers([
        ...customers,
        { id: Date.now(), ...form }
      ]);
    }

    setShowForm(false);
    setEditId(null);
  }

  function deleteCustomer(id) {
    if (window.confirm("Are you sure you want to delete?")) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  }

  const filteredCustomers = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  const sales = [35, 55, 42, 75, 58, 90, 68, 100, 72, 85, 65, 95];

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">S</div>
          <h2>Smart<span>CRM</span></h2>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          {menu.map(([name, Icon]) => (
            <button
              key={name}
              className={page === name ? "menu-item active" : "menu-item"}
              onClick={() => setPage(name)}
            >
              <Icon size={19} />
              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <h4>Need Help?</h4>
            <p>Contact our support team.</p>
            <button onClick={() => alert("Support coming soon!")}>
              Get Support
            </button>
          </div>

          <div className="profile">
            <div className="avatar">A</div>
            <div>
              <h4>Admin User</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>

      </aside>

      {/* MAIN */}

      <main className="main">

        <header className="topbar">

          <div>
            <p className="top-small">Pages / {page}</p>
            <h2>{page}</h2>
          </div>

          <div className="top-actions">

            <div className="top-search">
              <Search size={17} />
              <input placeholder="Search here..." />
            </div>

            <button className="notification">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="top-avatar">A</div>

          </div>

        </header>

        {/* DASHBOARD */}

        {page === "Dashboard" && (
          <>

            <div className="welcome-row">
              <div>
                <h2>Welcome back, Admin! 👋</h2>
                <p>Here's what's happening with your business today.</p>
              </div>

              <button className="date-btn">
                <CalendarDays size={17} />
                This Month
              </button>
            </div>

            {/* CARDS */}

            <div className="stats-grid">

              <div className="stat-card purple">
                <div className="stat-top">
                  <span>Total Customers</span>
                  <Users />
                </div>
                <h1>{customers.length}</h1>
                <p><TrendingUp size={15} /> Customer records</p>
              </div>

              <div className="stat-card blue">
                <div className="stat-top">
                  <span>Total Leads</span>
                  <UserPlus />
                </div>
                <h1>120</h1>
                <p><TrendingUp size={15} /> Potential customers</p>
              </div>

              <div className="stat-card orange">
                <div className="stat-top">
                  <span>Total Revenue</span>
                  <DollarSign />
                </div>
                <h1>₹85,000</h1>
                <p><TrendingUp size={15} /> Business revenue</p>
              </div>

              <div className="stat-card pink">
                <div className="stat-top">
                  <span>New Customers</span>
                  <Activity />
                </div>
                <h1>35</h1>
                <p><TrendingUp size={15} /> New registrations</p>
              </div>

            </div>

            {/* CHART AND ACTIVITY */}

            <div className="dashboard-grid">

              <section className="panel revenue-panel">

                <div className="panel-heading">
                  <div>
                    <h3>Revenue Overview</h3>
                    <p>Monthly revenue performance</p>
                  </div>
                  <span className="growth">+15.3%</span>
                </div>

                <h2 className="revenue-value">₹85,000</h2>

                <div className="chart">
                  {sales.map((height, i) => (
                    <div className="chart-column" key={i}>
                      <div
                        className="chart-bar"
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                  ))}
                </div>

                <div className="chart-labels">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(m => (
                    <span key={m}>{m}</span>
                  ))}
                </div>

              </section>

              <section className="panel activity-panel">

                <div className="panel-heading">
                  <div>
                    <h3>Recent Activity</h3>
                    <p>Latest updates</p>
                  </div>
                  <Activity size={20} />
                </div>

                <div className="activity-item">
                  <div className="activity-icon purple-bg">
                    <UserPlus />
                  </div>
                  <div>
                    <strong>New customer added</strong>
                    <p>Rahul Sharma joined</p>
                    <small>Today, 10:30 AM</small>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon green-bg">
                    <DollarSign />
                  </div>
                  <div>
                    <strong>New sale completed</strong>
                    <p>Order worth ₹12,000</p>
                    <small>Today, 09:15 AM</small>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon orange-bg">
                    <UserPlus />
                  </div>
                  <div>
                    <strong>New lead received</strong>
                    <p>Website enquiry</p>
                    <small>Yesterday</small>
                  </div>
                </div>

              </section>

            </div>

            {/* RECENT CUSTOMERS */}

            <section className="panel recent-panel">

              <div className="panel-heading">
                <div>
                  <h3>Recent Customers</h3>
                  <p>Latest registered customers</p>
                </div>

                <button
                  className="view-btn"
                  onClick={() => setPage("Customers")}
                >
                  View All <ArrowUpRight size={16} />
                </button>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Customer Name</th>
                    <th>Email Address</th>
                    <th>Phone Number</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.slice(0, 5).map(c => (
                    <tr key={c.id}>
                      <td>{c.name}</td>
                      <td>{c.email}</td>
                      <td>{c.phone}</td>
                      <td><span className="status">Active</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </section>

          </>
        )}

        {/* CUSTOMERS */}

        {page === "Customers" && (

          <section className="panel customer-page">

            <div className="panel-heading">
              <div>
                <h3>Customer Management</h3>
                <p>Manage all your customers here.</p>
              </div>

              <button className="add-btn" onClick={openAddForm}>
                <Plus size={17} /> Add Customer
              </button>
            </div>

            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search customer..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map(c => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td><span className="status">Active</span></td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => openEditForm(c)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteCustomer(c.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredCustomers.length === 0 && (
              <p className="empty-message">No customers found.</p>
            )}

          </section>
        )}

        {/* OTHER PAGES */}

        {page !== "Dashboard" && page !== "Customers" && (
          <section className="panel customer-page">
            <h3>{page}</h3>
            <p>This section will be developed next.</p>
          </section>
        )}

      </main>

      {/* ADD CUSTOMER FORM */}

      {showForm && (

        <div className="modal">

          <form className="customer-form" onSubmit={saveCustomer}>

            <div className="form-heading">
              <h2>{editId ? "Edit Customer" : "Add Customer"}</h2>
              <X
                onClick={() => setShowForm(false)}
                style={{ cursor: "pointer" }}
              />
            </div>

            <label>Customer Name</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Enter customer name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              placeholder="Enter email"
              required
            />

            <label>Phone Number</label>
            <input
              value={form.phone}
              onChange={e => setForm({ ...form, phone: e.target.value })}
              placeholder="Enter phone number"
              required
            />

            <button type="submit">
              {editId ? "Update Customer" : "Save Customer"}
            </button>

          </form>

        </div>

      )}

    </div>
  );
}

export default App;
