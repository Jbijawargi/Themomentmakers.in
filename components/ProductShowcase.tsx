const products = [
  "Bottles",
  "Mugs",
  "Magnetic Chargers",
  "Desk Accessories",
  "Comfort Cushions",
  "Tote Bags",
  "Apparel",
  "Lunch Boxes",
];

export default function ProductShowcase() {
  return (
    <section
      id="products"
      className="px-8 md:px-20 py-24"
    >
      <div className="max-w-3xl mb-16">
        <p className="uppercase tracking-[0.2em] text-sm opacity-60 mb-4">
          Workplace Essentials
        </p>

        <h2 className="text-4xl md:text-5xl leading-tight font-semibold">
          Curated products that support comfort, productivity,
          and belonging.
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <div
            key={index}
            className="aspect-square bg-white rounded-[28px] flex items-center justify-center text-center p-6 text-lg hover:shadow-xl transition duration-300"
          >
            {product}
          </div>
        ))}
      </div>
    </section>
  );
}