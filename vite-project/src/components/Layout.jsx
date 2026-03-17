import React from "react";
import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

const Layout = () => {
    const {isManager,isCashier,isChef} = useAuth();
  return (
    <>
      {/* Navbar */}
      <nav style={styles.nav}>
        <h2>MyApp</h2>
        <div>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/login" style={styles.link}>Login</Link>
          <Link to="/admin/users" style={styles.link}>Users</Link>
          <Link to="/admin/clinic" style={styles.link}>Clinic</Link>
          <Link to="/appointments/my" style={styles.link}>Appointment</Link>

          
                {/* <Link to="/clinics" style={styles.link}>Clinics</Link> */}
                
          
            
        </div>
      </nav>

      {/* Page Content */}
      <div style={styles.content}>
        <Outlet />
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2026 MyApp. All rights reserved.</p>
      </footer>
    </>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#1976d2",
    color: "white"
  },
  link: {
    marginLeft: "20px",
    color: "white",
    textDecoration: "none"
  },
  content: {
    minHeight: "80vh",
    padding: "20px"
  },
  footer: {
    textAlign: "center",
    padding: "15px",
    backgroundColor: "#f1f1f1"
  }
};

export default Layout;