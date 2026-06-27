import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-white mb-4">
          My Projects
        </h2>

        <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
          Here are some of my featured projects showcasing React, Redux,
          Tailwind CSS, and modern frontend development skills.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 hover:-translate-y-3 hover:border-purple-500 transition-all duration-300 shadow-xl"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl mb-5">
                🚀
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-relaxed">
                {project.description}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-6 px-5 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:scale-105 transition"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}