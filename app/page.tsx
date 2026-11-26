import Image from 'next/image';
import { FaWhatsapp, FaCoffee, FaWifi, FaHandsHelping, FaPercent } from 'react-icons/fa';

// Konfigurasi WhatsApp
const WA_NUMBER = '6281234567890'; 
const WA_MESSAGE = encodeURIComponent('Halo Kopi Senja, saya ingin memesan atau bertanya tentang menu.');
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

// Data Produk
const products = [
  {
    name: 'Es Kopi Susu Senja',
    price: 'Rp 25.000',
    desc: 'Espresso, susu segar, dan gula aren cair yang manisnya pas.',
    image: '/images/kopisusu.jpg',
  },
  {
    name: 'Double Espresso',
    price: 'Rp 22.000',
    desc: 'Ekstraksi biji kopi lokal pilihan, murni dan kuat untuk menemani fokus Anda.',
    image: '/images/kopi-ekspreso.jpeg', 
  },
  {
    name: 'Manual Brew',
    price: 'Rp 30.000',
    desc: 'Seduhan kopi hitam dingin yang menyegarkan dan menghilangkan kantuk.',
    image: '/images/manualbrew.jpg',
  },
];

export default function Home() {
  return (
    <>
      {/* Navbar Glassmorphism */}
      <header className="navbar">
        <div className="container nav-container">
          <a href="#" className="logo">
            <FaCoffee className="logo-icon" /> Kopi Senja
          </a>
          <nav className="nav-links">
            <a href="#tentang">Fasilitas</a>
            <a href="#produk">Menu</a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-nav">
              <FaWhatsapp size={18} className="icon-inline" />
              <span>Hubungi Kami</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-text">
            <span className="hero-subtitle">GOOD COFFEE. GOOD DAY.</span>
            <h1>
              Elevate<br />
              Your <span className="italic">Coffee</span><br />
              Experience
            </h1>
            <p>Biji kopi lokal pilihan, diseduh dengan hati. Temukan ketenangan dan cita rasa terbaik di setiap tegukan.</p>
            <a href="#produk" className="btn-primary">
              Pesan Sekarang
            </a>
          </div>
        </div>
      </section>

      {/* SECTION FASILITAS */}
      <section id="tentang" className="features-section">
        <div className="container">
          <div className="features-grid">
            
            {/* Card 1: WiFi */}
            <div className="feature-card">
              <div className="feature-icon"><FaWifi /></div>
              <h3>Free High-Speed WiFi</h3>
              <p>Koneksi internet cepat untuk menemani produktivitas atau sekadar bersantai menikmati kopi.</p>
            </div>

            {/* Card 2: Pelayanan */}
            <div className="feature-card">
              <div className="feature-icon"><FaHandsHelping /></div>
              <h3>Pelayanan Sepenuh Hati</h3>
              <p>Tim barista kami siap menyambut dan menyajikan cangkir terbaik dengan keramahan khas Kopi Senja.</p>
            </div>

            {/* Card 3: Diskon */}
            <div className="feature-card">
              <div className="feature-icon"><FaPercent /></div>
              <h3>Diskon 10% Member</h3>
              <p>Nikmati potongan harga spesial untuk setiap pembelian menu favorit Anda menggunakan kartu member.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Produk Section */}
      <section id="produk" className="section section-alt">
        <div className="container">
          <h2 className="section-title">Menu Favorit Kami</h2>
          <div className="product-grid">
            {products.map((p) => (
              <div key={p.name} className="product-card">
                <div className="product-image-wrapper">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={400}
                    height={300}
                    className="product-image"
                  />
                </div>
                <h3>{p.name}</h3>
                <p className="price">{p.price}</p>
                <p className="desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="kontak" className="footer">
        <div className="container">
          <p>&copy; 2026 Kopi Senja. Semua hak dilindungi.</p>
          <p>Jl. Senja Indah No. 10, Jakarta | Buka: 10:00 - 22:00</p>
        </div>
      </footer>
    </>
  );
}