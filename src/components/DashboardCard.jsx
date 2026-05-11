function DashboardCard(props) {
  return (
    <div style={{
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "220px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>

      <h3>{props.title}</h3>

      <h1 style={{
        color: "#4f46e5"
      }}>
        {props.value}
      </h1>

    </div>
  );
}

export default DashboardCard;