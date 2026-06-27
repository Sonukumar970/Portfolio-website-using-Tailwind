import profileImg from "../assets/sonu.jpeg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-white px-6 pt-24">

      {/* Background Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600/30 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-600/30 rounded-full blur-[120px]"></div>

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-left">

          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/20 border border-purple-400 text-purple-300 mb-6">
            👋 Hello, I'm
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight">
            Sonu Kumar{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Badal
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-300 max-w-xl">
            Frontend Developer | React Developer passionate about building
            modern, responsive, and user-friendly web applications using
            React, JavaScript, and Tailwind CSS.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
            <a
              href="#projects"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 hover:scale-105 transition duration-300 font-medium"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-3 rounded-full border border-gray-400 hover:bg-white hover:text-black transition duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side Profile */}
        <div className="order-1 md:order-2 flex justify-center mb-10 md:mb-0">
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-60"></div>

            <img
              src={profileImg}
              alt="Profile"
              className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-white/20 shadow-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
}