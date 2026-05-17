import Link from "next/link";

export default function Login() {
  return (
    <div className="portal-container">
      <div className="portal-card">
        <h2>Sign In</h2>
        <p className="subtitle">Welcome back! Please log in.</p>
        <form className="portal-form">
          <input type="email" placeholder="Email address" required />
          <input type="password" placeholder="Password" required />

          <button type="submit" className="btn btn-blue">Login</button>
        </form>
        <p className="small-text">
          Don’t have an account? <Link href="/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}
