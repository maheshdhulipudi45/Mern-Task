
// import { useEffect, useState } from "react";
// import API from "../services/api";
// import Navbar from "../components/Navbar";
// import { FaTrash, FaCheckCircle, FaPlus } from "react-icons/fa";

// export default function Dashboard() {
//   const [tasks, setTasks] = useState([]);
//   const [title, setTitle] = useState("");

//   const fetchTasks = async () => {
//     const res = await API.get("/tasks");
//     setTasks(res.data);
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const addTask = async () => {
//     if (!title.trim()) return;
//     await API.post("/tasks", { title });
//     setTitle("");
//     fetchTasks();
//   };

//   const deleteTask = async (id) => {
//     await API.delete(`/tasks/${id}`);
//     fetchTasks();
//   };

//   const toggleTask = async (task) => {
//     await API.put(`/tasks/${task._id}`, {
//       completed: !task.completed
//     });
//     fetchTasks();
//   };

//   const completedCount = tasks.filter(t => t.completed).length;
//   const pendingCount = tasks.length - completedCount;

//   return (
//     <div className="dashboard-container">
//       <Navbar />

//       <div className="dashboard-content">

//         <div className="stats">
//           <div className="stat-card total">
//             <h3>Total</h3>
//             <p>{tasks.length}</p>
//           </div>
//           <div className="stat-card completed">
//             <h3>Completed</h3>
//             <p>{completedCount}</p>
//           </div>
//           <div className="stat-card pending">
//             <h3>Pending</h3>
//             <p>{pendingCount}</p>
//           </div>
//         </div>

//         <div className="add-task-card">
//           <input
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             placeholder="Enter new task..."
//           />
//           <button onClick={addTask}>
//             <FaPlus />
//           </button>
//         </div>

//         <div className="task-list">
//           {tasks.map((task) => (
//             <div key={task._id} className="task-card">
//               <span
//                 className={task.completed ? "completed-text" : ""}
//               >
//                 {task.title}
//               </span>

//               <div className="task-actions">
//                 <button
//                   className="complete-btn"
//                   onClick={() => toggleTask(task)}
//                 >
//                   <FaCheckCircle />
//                 </button>

//                 <button
//                   className="delete-btn"
//                   onClick={() => deleteTask(task._id)}
//                 >
//                   <FaTrash />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import API from "../services/api";
import { FaTrash, FaCheckCircle, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

    const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");  // remove JWT
  navigate("/");                    // redirect to login
};

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await API.put(`/tasks/${task._id}`, {
      completed: !task.completed
    });
    fetchTasks();
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Navbar */}
      <div className="bg-white shadow-sm border-b px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800">
          Task Manager
        </h1>
        <button
  onClick={handleLogout}
  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
>
  Logout
</button>

      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-md border">
            <p className="text-sm text-gray-500">Total Tasks</p>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              {tasks.length}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border">
            <p className="text-sm text-gray-500">Completed</p>
            <h2 className="text-3xl font-bold text-green-600 mt-2">
              {completedCount}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border">
            <p className="text-sm text-gray-500">Pending</p>
            <h2 className="text-3xl font-bold text-red-500 mt-2">
              {pendingCount}
            </h2>
          </div>
        </div>

        {/* Add Task Card */}
        <div className="bg-white p-5 rounded-2xl shadow-md border mb-8">
          <div className="flex gap-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add a new task..."
              className="flex-1 border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={addTask}
              className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 transition flex items-center justify-center"
            >
              <FaPlus />
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center hover:shadow-md transition"
            >
              <span
                className={`text-gray-700 font-medium ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.title}
              </span>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleTask(task)}
                  className="text-green-500 hover:scale-110 transition"
                >
                  <FaCheckCircle />
                </button>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="text-red-500 hover:scale-110 transition"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
