import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        Go Business
      </div>

      <div className="footer-links">
        <a href="/">About</a>
        <a href="/">Contact</a>
        <a href="/">Privacy</a>
        <a href="/">Terms</a>
      </div>

      <div className="footer-copy">
        © 2024 Go Business, Inc.
      </div>
    </footer>
  );
}

export default Footer;