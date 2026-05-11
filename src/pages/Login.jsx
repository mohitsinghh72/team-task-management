import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password
        }
      );

      localStorage.setItem("token", response.data.token);

      alert(response.data.message);

      navigate("/dashboard");

    } catch (error) {

      alert(error.response.data.message);

    }

  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f3f4f6"
    }}>

      <div style={{
        width: "350px",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
      }}>

        <h1 style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "32px",
          fontWeight: "bold"
        }}>
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"

          value={email}

          onChange={(e) => {
            setEmail(e.target.value);
          }}

          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            boxSizing: "border-box"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"

          value={password}

          onChange={(e) => {
            setPassword(e.target.value);
          }}

          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            boxSizing: "border-box"
          }}
        />

        <button

          onClick={handleLogin}

          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Login
        </button>

        <p style={{
          marginTop: "20px",
          textAlign: "center"
        }}>
          Don't have an account?

          <Link
            to="/signup"
            style={{
              color: "#4f46e5",
              marginLeft: "5px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Signup
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;