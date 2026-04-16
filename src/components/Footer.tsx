export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="navbar__logo">
          <span className="navbar__logo-mark">S</span>
          <span className="navbar__logo-text">StyleGuide</span>
        </div>
        <p className="footer__text">
          Doğru markayı, doğru bütçeyle keşfet. © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
