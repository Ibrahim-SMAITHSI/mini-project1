// ============================================
// Komponen CardItem
// Menerima props dari CardList dan menampilkan
// satu card destinasi dengan gambar, informasi,
// rating, dan hover animation.
// ============================================

// Fungsi untuk mengubah rating angka menjadi bintang
function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += "★";
  }
  if (hasHalf) {
    stars += "½";
  }

  return stars;
}

function CardItem({ destination }) {
  // Destructuring props
  const { name, location, image, rating, description, category } = destination;

  return (
    <div className="card">
      {/* Gambar destinasi */}
      <div className="card-image-wrapper">
        <img
          src={image}
          alt={name}
          className="card-image"
          loading="lazy"
        />
        {/* Badge kategori */}
        <span className="card-badge">{category}</span>
      </div>

      {/* Konten card */}
      <div className="card-content">
        <h3 className="card-title">{name}</h3>
        <p className="card-location">📍 {location}</p>
        <p className="card-description">{description}</p>

        {/* Baris rating */}
        <div className="card-footer">
          <span className="card-rating">
            <span className="stars">{renderStars(rating)}</span>
            <span className="rating-number">{rating}</span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default CardItem;
