import { useState } from "react";
import axios from "axios";

function Login() {
  const [form, setForm] = useState({
    email: "rajnish@example.com",
    password: "123456",
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      window.location.href = "/";
    } catch (error) {
      alert("Login failed");
    }
  };

  return (
    <div className="page-center">
      <form className="card" onSubmit={handleLogin}>
        <h1>Login</h1>
        <p>Employee Task Management System</p>

        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
        />

        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Password"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;