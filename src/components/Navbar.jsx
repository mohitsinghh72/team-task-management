function Navbar() {
  return (
    <div style={{
      height: "70px",
      backgroundColor: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 30px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>

      <h2>
        Dashboard
      </h2>

      <button style={{
        padding: "10px 20px",
        backgroundColor: "#4f46e5",
        color: "white",
        border: "none",
        borderRadius: "8px"
      }}>
        Logout
      </button>

    </div>
  );
}

export default Navbar;