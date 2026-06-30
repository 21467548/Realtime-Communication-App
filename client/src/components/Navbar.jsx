import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🎥 RTCollab
      </div>

      <ul>
        <li>Home</li>
        <li>Meetings</li>
        <li>Profile</li>
      </ul>
    </nav>
  );
}