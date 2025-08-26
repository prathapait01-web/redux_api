import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";

export default function App() {
  return (
    <Router>
    
      <nav style={styles.navbar}>
        <div style={styles.logo}>ProductApp</div>
        <div>
          <Link to="/register" style={styles.link}>
            Register
          </Link>
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </div>
      </nav>

      
      <div style={styles.pageContainer}>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    background: "#262169ff",
    color: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "18px",
  },
  link: {
    marginLeft: "16px",
    textDecoration: "none",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "500",
    padding: "6px 10px",
    borderRadius: "6px",
    transition: "background 0.2s ease-in-out",
  },
  pageContainer: {
    padding: "20px",
  },
};
