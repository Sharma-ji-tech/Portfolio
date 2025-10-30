import React from "react";

export default function About() {
  const skills = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Git",
    "Figma",
    "Python",
    "Java",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* local styles for simple animations (self-contained) */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }
        .anim-fade-up { animation: fadeUp 700ms ease forwards; }
        .anim-delay-1 { animation-delay: 120ms; }
        .anim-delay-2 { animation-delay: 260ms; }
        .skill-float { animation: float 3000ms ease-in-out infinite; }
      `}</style>

      <h1
        className="text-4xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #0ea5e9 0%, #7c3aed 50%, #f97316 100%)",
          opacity: 0,
          animation: "fadeUp 750ms ease forwards",
          animationDelay: "40ms",
        }}
      >
        About Me 👋
      </h1>

      <div
        className="w-full max-w-4xl relative"
        style={{ animation: "fadeUp 800ms ease forwards", animationDelay: "140ms" }}
      >
        {/* decorative top accent */}
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
          <div className="w-36 h-2 rounded-full bg-gradient-to-r from-blue-300 to-purple-300 opacity-60 blur-sm"></div>
        </div>

        <div className="bg-white/90 dark:bg-gray-800/75 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-3xl shadow-lg p-8 sm:p-12 text-center">
          <p className="text-gray-700 dark:text-gray-300 text-lg sm:text-xl leading-relaxed mb-5">
            Hello! I'm{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-300">
              Abhishek Sharma
            </span>
            , a passionate developer who loves building elegant and performant web
            applications.
          </p>

          <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-5">
            I enjoy crafting user-friendly interfaces and exploring modern web
            technologies like{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-300">
              React
            </span>
            ,{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-300">
              Tailwind CSS
            </span>
            , and{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-300">
              JavaScript
            </span>
            . My goal is to build delightful digital experiences that solve real
            problems.
          </p>

          <p className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
            Outside of coding, I explore AI, design systems, and collaborate on
            creative projects with curious people.
          </p>

          {/* divider */}
          <div className="mt-8 mb-6 w-32 h-1 mx-auto rounded-full bg-gradient-to-r from-blue-200 to-purple-200"></div>

          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4 anim-fade-up anim-delay-1">
            Skills & Tools ⚙️
          </h2>

          {/* skills wrap */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {skills.map((skill, i) => {
              // give alternate subtle float to some pills for depth
              const floatClass = i % 3 === 0 ? "skill-float" : "";
              // small stagger using inline style animationDelay
              const delay = 180 + i * 60;
              return (
                <span
                  key={skill}
                  className={`text-sm sm:text-sm inline-flex items-center justify-center px-4 py-2 rounded-full shadow-sm border border-transparent transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-default ${floatClass}`}
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(239,246,255,0.9), rgba(238,246,255,0.7))",
                    color: "#075985",
                    animation: `fadeUp 650ms ease forwards`,
                    animationDelay: `${delay}ms`,
                    // subtle glass look for dark theme
                    backdropFilter: "saturate(120%) blur(4px)",
                  }}
                >
                  {skill}
                </span>
              );
            })}
          </div>

          {/* call-to-action / small note */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Looking for collaborations or internships?{" "}
              <span className="font-medium text-blue-600 dark:text-blue-300">
                Let's connect!
              </span>
            </div>
          </div>
        </div>

        {/* soft lower shadow */}
        <div className="mt-6 h-6 w-full max-w-3xl mx-auto rounded-lg blur-sm opacity-20" />
      </div>
    </div>
  );
}
