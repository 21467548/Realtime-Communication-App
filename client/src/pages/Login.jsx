import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const login = (e) => {

    e.preventDefault();

    if (email === "" || password === "") {

      alert("Please fill all fields");

      return;

    }

    alert("Login Successful");

    navigate("/room/123");

  };

  return (

    <div className="container">

      <h1>Login</h1>

      <form onSubmit={login}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">

          Login

        </button>

      </form>

    </div>

  );

}