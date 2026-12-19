import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Kharcha Club home">
      <img
        src="/side%20logo.png"
        alt=""
        className="brand-logo"
        width="32"
        height="32"
      />
      <span className="brand-text">
        <span className="brand-name">Kharcha Club</span>
        <span className="brand-tagline">Apna group, apna hisaab.</span>
      </span>
    </Link>
  );
}

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <Logo />
        <h1>{title}</h1>
        {subtitle && <p className="subtitle">{subtitle}</p>}
        {children}
        {footer && <p className="footer-link">{footer}</p>}
      </div>
    </main>
  );
}
