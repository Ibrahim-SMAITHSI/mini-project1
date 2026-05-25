// ============================================
// Komponen Footer
// Menampilkan informasi hak cipta dan
// credit di bagian bawah halaman.
// ============================================

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <span className="logo-icon">✈</span>
          <span className="footer-brand-name">Wanderlust</span>
        </div>

        <p className="footer-text">
          &copy; {currentYear} Wanderlust. All rights reserved.
        </p>

        <p className="footer-credit">
          Dibuat dengan ❤ untuk tugas SKL Rekayasa Perangkat Lunak
        </p>
      </div>
    </footer>
  );
}

export default Footer;
