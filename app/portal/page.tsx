import Link from "next/link";

export default function Portal() {
  return (
    <div className="portal-container">
      <div className="portal-card">
        <h2>Welcome to LIBRES NextApp</h2>
        <p className="subtitle">Choose how you want to continue.</p>
        <div className="portal-actions">
          <Link href="/login" className="btn btn-blue">Sign In</Link>
          <Link href="/signup" className="btn btn-green">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
