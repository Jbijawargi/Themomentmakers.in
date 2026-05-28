export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-8 md:px-20 pt-24">
      <div className="max-w-5xl">
        <p className="uppercase tracking-[0.2em] text-sm mb-6 opacity-60">
          Thoughtful onboarding experiences
        </p>

        <h1 className="text-5xl md:text-7xl leading-tight font-semibold max-w-4xl">
          Make every employee’s first day feel meaningful.
        </h1>

        <p className="mt-8 text-lg max-w-2xl leading-relaxed opacity-80">
          Curated onboarding experiences, personalized welcome kits,
          and workplace essentials designed for modern teams.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <button className="bg-black text-white px-8 py-4 rounded-full hover:scale-105 transition">
            Build a Welcome Kit
          </button>

          <button className="border border-black px-8 py-4 rounded-full hover:bg-black hover:text-white transition">
            Explore Solutions
          </button>
        </div>
      </div>
    </section>
  );
}