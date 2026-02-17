import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>Task Dashboard</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
