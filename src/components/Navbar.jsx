export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">

        <h1 className="text-lg md:text-2xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Sonu Portfolio
        </h1>

        <div className="flex items-center gap-4 md:gap-8">

          <ul className="flex items-center gap-3 md:gap-8 text-sm md:text-base text-gray-300 font-medium">
            <li>
              <a href="#about" className="hover:text-blue-400 transition">
                About
              </a>
            </li>

            <li>
              <a href="#projects" className="hover:text-purple-400 transition">
                Projects
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-pink-400 transition">
                Contact
              </a>
            </li>
          </ul>

          <a
            href="#contact"
            className="px-3 py-2 md:px-5 md:py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium"
          >
            Hire Me
          </a>

        </div>

      </div>
    </nav>
  );
}