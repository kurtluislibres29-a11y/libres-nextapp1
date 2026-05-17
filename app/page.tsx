import Link from "next/link";

export default function Home() {
  return (
    <div className="landing">
      <div className="left-section">
        <h2>Next.js Project Enhancement</h2>
        <p>
          Build a landing page and complete the login flow with clean validation.
          This updated project demonstrates a simple frontend flow for a landing page,
          user login, and account registration using the Next.js App Router.
        </p>
        <div className="buttons">
          <Link href="/signup" className="btn btn-orange">Create an account</Link>
          <Link href="/login" className="btn btn-blue">Sign in here</Link>
        </div>
      </div>

      <div className="overview">
        <span>App Router</span>
        <h3>Project Overview</h3>
        <ul>
          <li><strong>01 Landing Page</strong> – A polished homepage that introduces the project and guides visitors to the right action.</li>
          <li><strong>02 Login Page</strong> – A focused sign-in form with validation for email and password before submission.</li>
        </ul>
      </div>
    </div>
  );
}
