// ============================================
// Komponen CardList
// Menerima array data melalui props,
// lalu melakukan .map() untuk merender
// CardItem untuk setiap destinasi.
// ============================================

import CardItem from "./CardItem";

function CardList({ destinations }) {
  return (
    <div className="card-grid">
      {/* Looping array of objects menggunakan .map() */}
      {destinations.map((destination) => (
        <CardItem
          key={destination.id}      // key unik untuk React
          destination={destination} // props dikirim ke CardItem
        />
      ))}
    </div>
  );
}

export default CardList;
