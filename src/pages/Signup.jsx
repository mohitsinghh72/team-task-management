import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Member");

  const handleSignup = async () => {

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          password,
          role
        }
      );

      alert(response.data.message);

      navigate("/");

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
        width: "400px",
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
      }}>

        <h1 style={{
          textAlign: "center",
          marginBottom: "25px",
          fontSize: "32px",
          fontWeight: "bold"
        }}>
          Signup
        </h1>

        <input
          type="text"
          placeholder="Enter Name"

          value={name}

          onChange={(e) => {
            setName(e.target.value);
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
            marginBottom: "15px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            boxSizing: "border-box"
          }}
        />

        <input
          type="password"
          placeholder="Confirm Password"

          value={confirmPassword}

          onChange={(e) => {
            setConfirmPassword(e.target.value);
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

        <select

          value={role}

          onChange={(e) => {
            setRole(e.target.value);
          }}

          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #d1d5db",
            borderRadius: "8px"
          }}
        >
          <option>Admin</option>
          <option>Member</option>
        </select>

        <button

          onClick={handleSignup}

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
          Signup
        </button>

        <p style={{
          marginTop: "20px",
          textAlign: "center"
        }}>
          Already have an account?

          <Link
            to="/"
            style={{
              color: "#4f46e5",
              marginLeft: "5px",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Signup;