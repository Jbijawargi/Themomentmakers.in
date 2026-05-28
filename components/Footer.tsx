export default function Footer() {
  return (
    <footer
      id="contact"
      className="px-8 md:px-20 py-20 bg-black text-white"
    >
      <div className="max-w-4xl">
        <p className="uppercase tracking-[0.2em] text-sm opacity-60 mb-6">
          The Moment Makers
        </p>

        <h2 className="text-4xl md:text-5xl leading-tight font-semibold mb-8">
          Better first days for modern teams.
        </h2>

        <p className="max-w-2xl opacity-70 leading-relaxed mb-10">
          Thoughtful onboarding experiences designed to help
          employees feel welcomed, comfortable, and connected.
        </p>

        <button className="bg-white text-black px-8 py-4 rounded-full hover:scale-105 transition">
          Start a Conversation
        </button>
      </div>

      <div className="mt-20 opacity-40 text-sm">
        © 2026 The Moment Makers
      </div>
    </footer>
  );
}