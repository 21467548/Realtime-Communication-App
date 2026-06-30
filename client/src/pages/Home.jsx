import { Link } from "react-router-dom";

export default function Home() {
  return (

    <div className="container">

      <h1>Real-Time Collaboration App</h1>

      <p>
        Video Calling • Chat • Whiteboard • File Sharing
      </p>

      <div className="buttons">

        <Link to="/login">

          <button>Login</button>

        </Link>

        <Link to="/register">

          <button>Register</button>

        </Link>

      </div>

    </div>

  );
}