export default function Signup() {
  return (
    <div className="portal-container">
      <div className="portal-card">
        <h2>Create a new account</h2>
        <p className="subtitle">It’s quick and easy.</p>
        <form className="portal-form">
          <div className="form-row">
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
          </div>
          <input type="email" placeholder="Email address" required />
          <input type="password" placeholder="New password" required />

          <label className="label">Birthday</label>
          <input type="date" required />

          <label className="label">Gender</label>
          <div className="form-row">
            <label><input type="radio" name="gender" value="female" /> Female</label>
            <label><input type="radio" name="gender" value="male" /> Male</label>
            <label><input type="radio" name="gender" value="custom" /> Custom</label>
          </div>

          <button type="submit" className="btn btn-green">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
