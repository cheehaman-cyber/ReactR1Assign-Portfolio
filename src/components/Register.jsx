// Register.jsx: the REGISTRATION page (Lesson R6: LocalStorage).
// The user makes a username + password. If they pass the rules, I save them in localStorage:
//   localStorage key "username" = the username
//   localStorage key "password" = the password
// (localStorage = a small storage box in the browser. It stays even after you close the tab.)
// NOTE: in a real website you NEVER keep passwords in localStorage. This is only for practice.

import { useState } from "react";                     // useState = remember a value
import { Link, useNavigate } from "react-router-dom"; // Link = menu-style link, useNavigate = go to another page from code
import "./Auth.css";                                  // shared styles for Register + Login

// ===== PASSWORD RULES =====
// Each rule = a text to show + a test. test(password) gives true (passed) or false (failed).
const PASSWORD_RULES = [
    { text: "At least 8 characters",   test: (pw) => pw.length >= 8 },
    { text: "At least one number",     test: (pw) => /[0-9]/.test(pw) },         // /[0-9]/ = any digit
    { text: "At least one capital letter", test: (pw) => /[A-Z]/.test(pw) },     // /[A-Z]/ = any capital
    { text: "At least one symbol (e.g. ! @ # ?)", test: (pw) => /[^A-Za-z0-9]/.test(pw) }, // ^ = NOT a letter or number
];

function Register() {
    // ===== MEMORY (state) =====
    const [username, setUsername] = useState("");   // what is typed in the username box
    const [password, setPassword] = useState("");   // what is typed in the password box
    const [confirm, setConfirm] = useState("");     // the password typed a 2nd time
    const [error, setError] = useState("");         // a red message when something is wrong
    const navigate = useNavigate();                 // navigate("/login") = go to the login page

    // ===== WHEN THE FORM IS SENT =====
    function handleSubmit(event) {
        event.preventDefault();                     // stop the browser from reloading the page

        const name = username.trim();               // trim = remove spaces at the start and end
        if (name.length < 3) {
            setError("Username must be at least 3 characters.");
            return;                                 // return = stop here, don't save
        }
        // every = are ALL rules passed?
        const allRulesPassed = PASSWORD_RULES.every((rule) => rule.test(password));
        if (!allRulesPassed) {
            setError("Your password does not follow all the rules.");
            return;
        }
        if (password !== confirm) {
            setError("The two passwords are not the same.");
            return;
        }

        // ===== SAVE IN LOCALSTORAGE (one for username, one for password) =====
        localStorage.setItem("username", name);
        localStorage.setItem("password", password);

        alert("Account created! Please log in.");   // small pop-up message
        navigate("/login");                         // send the user to the login page
    }

    return (
        <section className="auth">
            <h1>Create an account</h1>
            <p className="auth-intro">Register to play Real or Fake? 🐱</p>

            <form className="auth-card" onSubmit={handleSubmit}>
                <label htmlFor="reg-username">Username</label>
                <input
                    id="reg-username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}  // each letter: save the new text
                    autoComplete="username"
                />

                <label htmlFor="reg-password">Password</label>
                <input
                    id="reg-password"
                    type="password"                     // type="password" = shows dots, not the letters
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                />

                {/* the rules list: each rule turns green (✔) as soon as the password passes it */}
                <ul className="auth-rules">
                    {PASSWORD_RULES.map((rule) => {
                        const passed = rule.test(password);
                        return (
                            <li key={rule.text} className={passed ? "passed" : ""}>
                                {passed ? "✔" : "✘"} {rule.text}
                            </li>
                        );
                    })}
                </ul>

                <label htmlFor="reg-confirm">Confirm password</label>
                <input
                    id="reg-confirm"
                    type="password"
                    value={confirm}
                    onChange={(event) => setConfirm(event.target.value)}
                    autoComplete="new-password"
                />

                {error && <p className="auth-error">{error}</p>}   {/* only show when there is an error */}

                <button type="submit" className="auth-button">Register</button>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </form>
        </section>
    );
}

export default Register;                            // send it out so App.jsx can show it on /register
