import { useEffect, useState } from "react";

const API_BASE = "http://localhost:8080/api/employees";

function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const loadEmployees = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setEmployees(data);
      setFilteredEmployees(data);
    } catch (err) {
      setMessage(`Error loading employees: ${err.message}`);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredEmployees(employees);
      return;
    }
    const filtered = employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEmployees(filtered);
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const payload = {
        name,
        email,
        department,
        salary: Number(salary),
      };

      if (editingId) {
        // Update
        const res = await fetch(`${API_BASE}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `Status ${res.status}`);
        }

        alert("Employee updated successfully!");
        setEditingId(null);
      } else {
        // Add new
        const res = await fetch(API_BASE, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `Status ${res.status}`);
        }

        alert("Employee added successfully!");
      }

      setName("");
      setEmail("");
      setDepartment("");
      setSalary("");
      await loadEmployees();
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setName(emp.name);
    setEmail(emp.email);
    setDepartment(emp.department);
    setSalary(emp.salary);
    window.scrollTo(0, 0);
  };

  const handleCancel = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setDepartment("");
    setSalary("");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    setMessage("");
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        const text = await res.text();
        throw new Error(text || `Status ${res.status}`);
      }
      alert("Employee deleted successfully!");
      await loadEmployees();
    } catch (err) {
      setMessage(`Error deleting: ${err.message}`);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Employees Management</h2>

        {/* Search Section */}
        <div style={styles.searchSection}>
          <input
            style={styles.searchInput}
            placeholder="Search by name, email, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button style={styles.searchButton} onClick={handleSearch}>
            Search
          </button>
          <button
            style={styles.resetButton}
            onClick={() => {
              setSearchTerm("");
              setFilteredEmployees(employees);
            }}
          >
            Reset
          </button>
        </div>

        {/* Form Section */}
        <form onSubmit={handleAddOrUpdate} style={styles.form}>
          <h3 style={styles.formTitle}>
            {editingId ? "Update Employee" : "Add New Employee"}
          </h3>

          <div style={styles.row}>
            <input
              style={styles.input}
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              style={styles.input}
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={styles.row}>
            <input
              style={styles.input}
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />
            <input
              style={styles.input}
              placeholder="Salary"
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              required
            />
          </div>

          <div style={styles.buttonRow}>
            <button style={styles.submit} type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : editingId
                ? "Update Employee"
                : "Add Employee"}
            </button>
            {editingId && (
              <button
                style={styles.cancelButton}
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p style={styles.message}>{message}</p>}

        {/* Table Section */}
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Department</th>
                <th style={styles.th}>Salary</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td style={styles.td}>{emp.id}</td>
                  <td style={styles.td}>{emp.name}</td>
                  <td style={styles.td}>{emp.email}</td>
                  <td style={styles.td}>{emp.department}</td>
                  <td style={styles.td}>₹{emp.salary}</td>
                  <td style={styles.td}>
                    <button
                      style={styles.editButton}
                      onClick={() => handleEdit(emp)}
                    >
                      Edit
                    </button>
                    <button
                      style={styles.delete}
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredEmployees.length === 0 && (
                <tr>
                  <td style={styles.td} colSpan="6">
                    {employees.length === 0
                      ? "No employees yet"
                      : "No results found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: 16,
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    boxSizing: "border-box",
  },
  card: {
    width: "100%",
    maxWidth: 1200,
    background: "#ffffff",
    padding: 32,
    borderRadius: 16,
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },
  title: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 24,
    color: "#1f2937",
  },
  searchSection: {
    display: "flex",
    gap: 10,
    marginBottom: 24,
    flexWrap: "wrap",
  },
  searchInput: {
    flex: 1,
    minWidth: "200px",
    padding: "12px 14px",
    borderRadius: 8,
    border: "2px solid #e5e7eb",
    fontSize: 14,
    color: "#1f2937",
  },
  searchButton: {
    padding: "12px 20px",
    borderRadius: 8,
    border: "none",
    background: "#7c3aed",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 14,
  },
  resetButton: {
    padding: "12px 20px",
    borderRadius: 8,
    border: "2px solid #e5e7eb",
    background: "#ffffff",
    color: "#6b7280",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 14,
  },
  form: {
    marginBottom: 24,
    display: "flex",
    flexDirection: "column",
    gap: 12,
    background: "#f9fafb",
    padding: 20,
    borderRadius: 12,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: "#1f2937",
    marginBottom: 8,
  },
  row: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
  },
  input: {
    flex: 1,
    minWidth: "150px",
    padding: "12px 14px",
    borderRadius: 8,
    border: "2px solid #e5e7eb",
    fontSize: 14,
    color: "#1f2937",
    fontWeight: 500,
  },
  buttonRow: {
    display: "flex",
    gap: 10,
  },
  submit: {
    padding: "12px 20px",
    borderRadius: 8,
    border: "none",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 14,
    transition: "all 0.3s ease",
  },
  cancelButton: {
    padding: "12px 20px",
    borderRadius: 8,
    border: "2px solid #e5e7eb",
    background: "#ffffff",
    color: "#6b7280",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 14,
  },
  message: {
    marginBottom: 16,
    padding: 12,
    borderRadius: 8,
    background: "#fecaca",
    color: "#991b1b",
    fontSize: 14,
    fontWeight: 500,
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: 14,
    borderBottom: "2px solid #2563eb",
    fontSize: 14,
    fontWeight: 700,
    color: "#ffffff",
    background: "#2563eb",
  },
  td: {
    padding: 14,
    borderBottom: "1px solid #e5e7eb",
    fontSize: 14,
    color: "#374151",
  },
  editButton: {
    marginRight: 8,
    padding: "6px 12px",
    borderRadius: 6,
    border: "none",
    background: "#f59e0b",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    transition: "all 0.3s ease",
  },
  delete: {
    padding: "6px 12px",
    borderRadius: 6,
    border: "none",
    background: "#dc2626",
    color: "#ffffff",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    transition: "all 0.3s ease",
  },
};

export default EmployeesPage;
