export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Sonu Kumar Badal
        </h3>

        <p className="text-gray-400 mt-3">
          Frontend Developer | React Developer | Building Modern Web Experiences
        </p>

        <div className="flex justify-center gap-6 mt-6">
          <a
            href="#"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href="#"
            className="text-gray-400 hover:text-blue-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="#"
            className="text-gray-400 hover:text-pink-400 transition"
          >
            Instagram
          </a>
        </div>

        <div className="mt-6 border-t border-white/10 pt-6">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Sonu Kumar Badal. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}