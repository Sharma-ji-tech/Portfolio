export default function Project() {
  const projects = [
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive personal portfolio website built using React and Tailwind CSS. It showcases my skills, education, and contact details.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
    },
    {
      title: "E-Commerce Store",
      description:
        "A static front-end design of an online clothing store with product listing, cart layout, and responsive design.",
      tech: ["HTML", "CSS", "React"],
    },
    {
      title: "Weather Dashboard",
      description:
        "A simple static weather dashboard design with cards representing different cities’ weather conditions.",
      tech: ["React", "Tailwind CSS"],
    },
    {
      title: "Task Manager UI",
      description:
        "A clean to-do list interface design with task cards and filters for completed or pending tasks.",
      tech: ["React", "Tailwind CSS"],
    },
    {
      title: "Blog Website Layout",
      description:
        "A responsive blog layout with sample posts, navigation bar, and footer. Designed for reading experience.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ];

  return (
    <div className="min-h-[80vh] bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-6 py-10">
      <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-200 mb-8">
        My Projects 💻
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
          >
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-100 mb-2">
              {project.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-3">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
