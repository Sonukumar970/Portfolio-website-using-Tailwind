import profileImg from "../assets/sonu.jpeg";
export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side Image */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-40 rounded-full"></div>

            <img
            src={profileImg} alt="Profile"
            className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-white/20 shadow-2xl"
             />
            
          </div>
        </div>

        {/* Right Side Content */}
        <div>
          <span className="text-purple-400 font-semibold uppercase tracking-wider">
            About Me
          </span>

          <h2 className="text-5xl font-bold text-white mt-3 mb-6">
            Frontend Developer &
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {" "}React Enthusiast
            </span>
          </h2>

          <p className="text-gray-300 leading-8 text-lg">
            I am a passionate Frontend Developer with experience in React,
            JavaScript, Tailwind CSS, Redux, and modern web technologies.
            I enjoy creating responsive, interactive, and user-friendly web
            applications that provide excellent user experiences.
          </p>

          <p className="text-gray-400 mt-6 leading-7">
            My focus is on writing clean, maintainable code and building
            modern web interfaces that are both visually appealing and
            performance optimized.
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-3 mt-8">
            {[
              "React",
              "JavaScript",
              "Tailwind CSS",
              "Redux",
              "HTML5",
              "CSS3",
              "Git",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white/10 border border-white/10 rounded-full text-gray-300 backdrop-blur-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}