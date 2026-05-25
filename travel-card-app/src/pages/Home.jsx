// ============================================
// Halaman Home
// Tempat utama aplikasi: menampilkan header,
// search bar, daftar card yang sudah difilter,
// dan footer.
// Menggunakan useState untuk fitur search.
// ============================================

import { useState } from "react";

import Header from "../components/Header";
import CardList from "../components/CardList";
import Footer from "../components/Footer";

// Import data dari folder data
import destinations from "../data/data";

function Home() {
  // State untuk menyimpan nilai input search
  const [searchTerm, setSearchTerm] = useState("");

  // Filter data berdasarkan input search (case-insensitive)
  // Mencocokkan name, location, category, atau description
  const filteredDestinations = destinations.filter((dest) => {
    const term = searchTerm.toLowerCase();
    return (
      dest.name.toLowerCase().includes(term) ||
      dest.location.toLowerCase().includes(term) ||
      dest.category.toLowerCase().includes(term) ||
      dest.description.toLowerCase().includes(term)
    );
  });

  return (
    <>
      {/* Header / Navbar */}
      <Header />

      {/* Bagian Hero / Section Title */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2 className="hero-title">Jelajahi Dunia</h2>
          <p className="hero-subtitle">
            Temukan destinasi impianmu dari berbagai penjuru dunia
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="search-section">
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Cari destinasi, lokasi, atau kategori..."
            value={searchTerm}
            // Setiap kali user mengetik, state diupdate
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        {/* Info jumlah hasil */}
        <p className="search-result-info">
          {filteredDestinations.length} destinasi ditemukan
        </p>
      </section>

      {/* Section Title */}
      <section id="explore" className="destinations-section">
        <div className="section-header">
          <h2 className="section-title">Destinasi Populer</h2>
          <div className="section-line"></div>
        </div>

        {/* Daftar Card — dikirim sebagai props */}
        <CardList destinations={filteredDestinations} />
      </section>

      {/* Footer / About */}
      <section id="about">
        <Footer />
      </section>
    </>
  );
}

export default Home;
