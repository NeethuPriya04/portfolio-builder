import { useState } from "react"

function Login({ setIsLoggedIn }) {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (email && password) {
      setIsLoggedIn(true);
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-brand">
          <div className="brand-icon">✦</div>
          <h1>PortfolioBuilder</h1>
        </div>
        <div className="login-headline">
          <h2>Your story,<br />beautifully told.</h2>
          <p>Create a stunning portfolio in minutes. No design skills needed — just your work, your words, your world.</p>
        </div>
        <div className="login-features">
          <div className="login-feature">✦ Beautiful templates</div>
          <div className="login-feature">✦ One-click PDF export</div>
          <div className="login-feature">✦ Dark & light mode</div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-box">
          <h3>{isSignup ? "Create Account" : "Welcome Back"}</h3>
          <p className="login-sub">{isSignup ? "Start building your portfolio" : "Sign in to continue"}</p>

          {isSignup && <input type="text" placeholder="Full Name" />}
          <input type="email" placeholder="Email address" onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

          <button className="login-btn" onClick={handleSubmit}>
            {isSignup ? "Create Account →" : "Sign In →"}
          </button>

          <p className="login-switch">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <span onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? " Sign In" : " Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login