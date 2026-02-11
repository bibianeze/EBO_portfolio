const projects = [
  {
    name: "JobMe — Job Marketplace",
    link: "https://jobme-client.vercel.app",
    desc: "A responsive job marketplace frontend with clean UI and intuitive navigation.",
  },
  {
    name: "MB Events — Event Platform",
    link: "https://mbevents.vercel.app/",
    desc: "An event management interface designed for clarity and engagement.",
  },
  {
    name: "Torii Gate — Cultural Website",
    link: "https://torii-gate-zeta.vercel.app",
    desc: "A visually driven project focusing on storytelling and layout.",
  },
  {
    name: "Inklune — Community Platform",
    link: "https://inklune.vercel.app/",
    desc: "A community-oriented frontend emphasizing accessibility and structure.",
  },
  {
    name: "CoBuilders — Construction Services",
    link: "https://cobuilders-fe.vercel.app/",
    desc: "A professional business frontend with strong visual hierarchy.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-12">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.name}
            className="bg-gray-900 p-6 rounded-xl border border-gray-800"
          >
            <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
            <p className="text-gray-400 mb-4">{project.desc}</p>
            <a
              href={project.link}
              target="_blank"
              className="text-primary hover:underline"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}