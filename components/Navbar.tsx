export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-6 fixed top-0 z-50 bg-[#F8F5F0]/80 backdrop-blur-md">
      <div className="text-xl font-semibold tracking-wide">
        The Moment Makers
      </div>

      <div className="hidden md:flex gap-8 text-sm">
        <a href="#solutions" className="hover:opacity-70 transition">
          Solutions
        </a>

        <a href="#products" className="hover:opacity-70 transition">
          Products
        </a>

        <a href="#about" className="hover:opacity-70 transition">
          About
        </a>

        <a href="#contact" className="hover:opacity-70 transition">
          Contact
        </a>
      </div>
    </nav>
  );
}