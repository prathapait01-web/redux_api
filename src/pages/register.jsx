import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("👉 Sending:", form); 
      const res = await axios.post("http://localhost:4000/auth/register", form, {
        headers: { "Content-Type": "application/json" },
      });
      console.log("Register success:", res.data);
      alert("Registered successfully!");
    } catch (err) {
      console.error("Register error:");
      alert("Register failed: ");
    }
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #ff9966, #ff5e62)", // 🔥 Different gradient than login
    },
    form: {
      background: "#fff",
      padding: "40px 30px",
      borderRadius: "12px",
      boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
      width: "350px",
      textAlign: "center",
    },
    input: {
      width: "70%",
      padding: "12px",
      margin: "10px 0",
      border: "1px solid #ccc",
      borderRadius: "8px",
      outline: "none",
      fontSize: "14px",
    },
    button: {
      width: "50%",
      padding: "12px",
      marginTop: "15px",
      border: "none",
      borderRadius: "8px",
      background: "#ff5e62",
      color: "#fff",
      fontWeight: "bold",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: "20px", color: "#333" }}>Register</h2>
        <input
          style={styles.input}
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />
        <input
          style={styles.input}
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          style={styles.input}
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <button style={styles.button} type="submit">
          Register
        </button>
      </form>
    </div>
  );
}
