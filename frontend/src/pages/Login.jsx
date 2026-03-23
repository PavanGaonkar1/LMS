import { useState } from "react";
import { loginUser } from "../api/auth";
import { useNavigate } from "react-router-dom";
function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const data = await loginUser({
        email,
        password
      });

      localStorage.setItem("token", data.token);

      navigate("/");
    } catch (error) {

      alert("Login failed");

    }

  };

  return (

    <div className="flex justify-center items-center min-h-screen">

      <form
        onSubmit={handleLogin}
        className="bg-gray-100 dark:bg-gray-800 p-8 rounded-xl w-96 flex flex-col gap-4"
      >

        <h2 className="text-2xl font-bold text-center">
          Login
        </h2>

      <input
        type="email"
        placeholder="Email"
        className="p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white outline-none"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

        <input
          type="password"
          placeholder="Password"
          className="p-2 rounded bg-white dark:bg-gray-700 text-black dark:text-white outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded"
        >
          Login
        </button>

      </form>

    </div>

  );
}

export default Login;