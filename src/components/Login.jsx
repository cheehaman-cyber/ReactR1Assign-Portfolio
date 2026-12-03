// Login.jsx: the LOGIN page (Lesson R6: LocalStorage).
// The user types a username + password. I compare them with what Register.jsx saved in localStorage.
// Correct → save "isLoggedIn" = "true" and go to the game page.  Wrong → show a red message.

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";                                  // same styles as the Register page

function Login() {
    // ===== MEMORY (state) =====
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();                 // navigate("/game") = go to the game page

    // ===== WHEN THE LOGIN BUTTON IS CLICKED =====
    function handleSubmit(event) {
        event.preventDefault();                     // stop the page from reloading

        // get what Register.jsx saved (null = nothing saved yet)
        const savedUsername = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        if (savedUsername === null) {
            setError("No account found. Please register first.");
            return;
        }
        // check BOTH: username AND password must match
        if (username.trim() === savedUsername && password === savedPassword) {
            localStorage.setItem("isLoggedIn", "true");   // remember that the user is logged in
            navigate("/game");                             // all correct: go to the game!
        } else {
            setError("Wrong username or password. Try again.");
        }
    }

    return (
        <section className="auth">
            <h1>Log in</h1>
            <p className="auth-intro">Log in to play Real or Fake? 🐱</p>

            <form className="auth-card" onSubmit={handleSubmit}>
                <label htmlFor="login-username">Username</label>
                <input
                    id="login-username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    autoComplete="username"
                />

                <label htmlFor="login-password">Password</label>
                <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                />

                {error && <p className="auth-error">{error}</p>}

                <button type="submit" className="auth-button">Log in</button>

                <p className="auth-switch">
                    No account yet? <Link to="/register">Register</Link>
                </p>
            </form>
        </section>
    );
}

export default Login;                               // send it out so App.jsx can show it on /login
