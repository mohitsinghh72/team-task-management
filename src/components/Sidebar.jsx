function Sidebar() {
  return (
    <div style={{
      width: "250px",
      backgroundColor: "#111827",
      color: "white",
      padding: "20px",
      height: "100vh"
    }}>

      <h1 style={{
        marginBottom: "40px"
      }}>
        Task Manager
      </h1>

      <ul style={{
        listStyle: "none",
        padding: 0
      }}>

        <li style={{ marginBottom: "20px" }}>
          Dashboard
        </li>

        <li style={{ marginBottom: "20px" }}>
          Projects
        </li>

        <li style={{ marginBottom: "20px" }}>
          Tasks
        </li>

        <li style={{ marginBottom: "20px" }}>
          Team
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;