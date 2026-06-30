import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const register = (e) => {

    e.preventDefault();

    if (name === "" || email === "" || password === "") {

      alert("Please fill all fields");

      return;

    }

    alert("Registration Successful");

    navigate("/login");

  };

  return (

    <div className="container">

      <h1>Create Account</h1>

      <form onSubmit={register}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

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

          Register

        </button>

      </form>

    </div>

  );

}