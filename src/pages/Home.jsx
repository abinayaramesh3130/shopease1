import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Digital Thermometer",
    price: 250,
    image: "/images/thermometer.png",
    category: "Healthcare"
  },
  {
    id: 2,
    name: "BP Monitor",
    price: 1800,
    image: "/images/BP-monitor.png",
    category: "Healthcare"
  },
  {
    id: 3,
    name: "First Aid Kit",
    price: 550,
    image: "/images/first-aid.png",
    category: "First Aid"
  },
  {
    id: 4,
    name: "Hand Sanitizer",
    price: 120,
    image: "/images/sanitizer.png",
    category: "Personal Care"
  },
  {
    id: 5,
    name: "Face Masks",
    price: 100,
    image: "/images/mask.png",
    category: "Protection"
  },
  {
    id: 6,
    name: "Digital Weighing Scale",
    price: 950,
    image: "/images/weight-machine.png",
    category: "Healthcare"
  }
];

function Home() {
  return (
    <div>
      <h1>Welcome to Medicare</h1>
      <h2>Your Health, Our Priority</h2>

      <h2>Our Healthcare Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px"
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;