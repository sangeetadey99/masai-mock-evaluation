import React from "react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsAuth }) {
  const emailRef = useRef(null);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  const handleLogin = () => {
    if (email === "admin@gmail.com" && password === "admin1234") {
      alert("Login Successful");
      setIsAuth(true);
      navigate("/admin");
    } else {
      alert("Wrong Credentials");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        ref={emailRef}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
