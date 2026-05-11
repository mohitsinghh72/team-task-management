import { useState } from "react";
function Dashboard() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/";
  }
    const [tasks, setTasks] = useState([
        {
            title: "Design Dashboard UI",
            assignedTo: "Mohit",
            status: "In Progress",
            dueDate: "15 May"
        },
        {
            title: "Build Authentication",
            assignedTo: "Rahul",
            status: "Completed",
            dueDate: "12 May"
        }
    ]);

    const [title, setTitle] = useState("");
    const [assignedTo, setAssignedTo] = useState("");
    const [status, setStatus] = useState("");
    const [dueDate, setDueDate] = useState("");
    
  return (
    <div style={{
      display: "flex",
      minHeight: "100vh"
    }}>

      {/* Sidebar */}
      <div style={{
        width: "250px",
        backgroundColor: "#111827",
        color: "white",
        padding: "30px"
      }}>

        <h1 style={{
          marginBottom: "40px"
        }}>
          Task Manager
        </h1>

        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
          <p>Dashboard</p>
          <p>Projects</p>
          <p>Tasks</p>
          <p>Team</p>
        </div>

      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        backgroundColor: "#f3f4f6",
        padding: "30px"
      }}>

        {/* Navbar */}
        <div style={{
          height: "70px",
          backgroundColor: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 30px",
          borderRadius: "12px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}>

          <h2>
            Dashboard
          </h2>

          <button 
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            style={{
            padding: "10px 20px",
            backgroundColor: "#4f46e5",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}>
            Logout
          </button>

        </div>

        {/* Welcome */}
        <h1 style={{
          marginTop: "30px"
        }}>
          Welcome Back 👋
        </h1>

        {/* Cards */}
        <div style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
          flexWrap: "wrap"
        }}>

          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <h3>Total Projects</h3>

            <h1 style={{
              color: "#4f46e5"
            }}>
              12
            </h1>
          </div>

          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <h3>Total Tasks</h3>

            <h1 style={{
              color: "#4f46e5"
            }}>
              48
            </h1>
          </div>

          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <h3>Completed</h3>

            <h1 style={{
              color: "green"
            }}>
              30
            </h1>
          </div>

          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "220px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <h3>Overdue</h3>

            <h1 style={{
              color: "red"
            }}>
              5
            </h1>
          </div>

        </div>

        {/* Create Task Form */}

<div style={{
  marginTop: "40px",
  backgroundColor: "white",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
}}>

  <h2 style={{
    marginBottom: "20px"
  }}>
    Create New Task
  </h2>

  <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  }}>

    <input
      type="text"
      placeholder="Task Title"
      value={title}
      onChange={(e) => {
        setTitle(e.target.value);
      }}
      style={{
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "16px"
      }}
    />

    <textarea
      placeholder="Task Description"
      rows="4"
      style={{
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "16px",
        resize: "none"
      }}
    />

    <select
        value={assignedTo}
        onChange={(e) => {
        setAssignedTo(e.target.value);
    }}
      style={{
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "16px"
      }}
    >

      <option>
        Assign Member
      </option>

      <option>
        Mohit
      </option>

      <option>
        Rahul
      </option>

    </select>

    <select
    value={status}
    onChange={(e) => {
    setStatus(e.target.value);
    }}
      style={{
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "16px"
      }}
    >

      <option>
        Select Status
      </option>

      <option>
        Pending
      </option>

      <option>
        In Progress
      </option>

      <option>
        Completed
      </option>

    </select>

    <input
      type="date"
      value={dueDate}

      onChange={(e) => {
        setDueDate(e.target.value);
        }}
      style={{
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "16px"
      }}
    />

    <button 
        onClick={() => {
            const newTask = {
                title: title,
                assignedTo: assignedTo,
                status: status,
                dueDate: dueDate
            };

            setTasks([...tasks, newTask]);

        }}
        style = {{
      padding: "12px",
      backgroundColor: "#4f46e5",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer"
    }}>
      Create Task
    </button>

  </div>

</div>

        {/* Task Table */}
        <div style={{
          marginTop: "40px",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}>

          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px"
          }}>

            <h2>
              Recent Tasks
            </h2>

            <button style={{
              padding: "10px 18px",
              backgroundColor: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "8px"
            }}>
              + Create Task
            </button>

          </div>

          <table style={{
            width: "100%"
          }}>

            <thead>

              <tr>

                <th style={{ textAlign: "left", padding: "12px" }}>
                  Task
                </th>

                <th style={{ textAlign: "left", padding: "12px" }}>
                  Assigned To
                </th>

                <th style={{ textAlign: "left", padding: "12px" }}>
                  Status
                </th>

                <th style={{ textAlign: "left", padding: "12px" }}>
                  Due Date
                </th>

              </tr>

            </thead>

            <tbody>

                {tasks.map((task, index) => (
                 <tr key={index}>

                    <td style={{ padding: "12px" }}>
                        {task.title}
                    </td>

                    <td style={{ padding: "12px" }}>
                        {task.assignedTo}
                    </td>

                    <td style={{ padding: "12px" }}>
                        {task.status}
                    </td>

                    <td style={{ padding: "12px" }}>
                        {task.dueDate}
                    </td>

                </tr>
            ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;