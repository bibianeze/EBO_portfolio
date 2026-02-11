const skills = [
  "React.js",
  "JavaScript (ES6+)",
  "HTML5 & CSS3",
  "Tailwind CSS",
  "Responsive Design",
  "API Integration",
  "Git & GitHub",
  "Vercel Deployment",
  "UI/UX Best Practices",
  "Component Architecture",
];

export default function Skills() {
  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-semibold mb-10">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-gray-800 p-4 rounded-lg text-center"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}