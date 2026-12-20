
import { useState } from "react";
import Modal from "./Modal";

// Sign up / Log in form with basic validation (demo - no backend)
export default function AuthModal({ mode, context, onClose, onSwitch }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const isSignup = mode === "signup";

  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    setError("");
    setDone(true);
  };

  return (
    <Modal onClose={onClose}>
      {done ? (
        <div className="auth-done">
          <h3>Thank you!</h3>
          <p>This is a demo project, so no real account was created.</p>
          <button className="btn-slant" onClick={onClose}>Close</button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit} noValidate>
          <h3>{isSignup ? "Sign Up for Free" : "Log in"}</h3>
          {context && <p className="auth-context">Enrol in: <b>{context}</b></p>}
          {isSignup && <input name="name" type="text" placeholder="Full name" />}
          <input name="email" type="email" placeholder="Email address" />
          <input name="password" type="password" placeholder="Password" />
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="btn-slant">{isSignup ? "Create account" : "Log in"}</button>
          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <button type="button" onClick={() => onSwitch(isSignup ? "login" : "signup")}>
              {isSignup ? "Log in" : "Sign up"}
            </button>
          </p>
        </form>
      )}
    </Modal>
  );
}