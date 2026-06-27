export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-b from-indigo-950 via-slate-950 to-black"
    >
      <div className="max-w-4xl mx-auto text-center">

        <span className="text-purple-400 uppercase tracking-widest font-semibold">
          Contact
        </span>

        <h2 className="text-5xl font-bold text-white mt-4">
          Let's Work Together
        </h2>

        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          I'm always interested in new opportunities, freelance projects,
          and collaborations. Feel free to reach out anytime.
        </p>

        <div className="mt-12 bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h3 className="text-2xl font-semibold text-white mb-4">
            Get In Touch
          </h3>

          <p className="text-gray-300 mb-6">
            📧 sonukumarbadal@example.com
          </p>

          <a
            href="mailto:sonukumarbadal@example.com"
            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:scale-105 transition duration-300"
          >
            Say Hello 👋
          </a>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mt-8">
            <a
              href="#"
              className="px-4 py-2 rounded-full bg-white/10 text-gray-300 hover:bg-purple-500 hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="#"
              className="px-4 py-2 rounded-full bg-white/10 text-gray-300 hover:bg-blue-500 hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="px-4 py-2 rounded-full bg-white/10 text-gray-300 hover:bg-pink-500 hover:text-white transition"
            >
              Instagram
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}