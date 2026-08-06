import FocusCard from "./FocusCard";
import AchievementCard from "./AchievementCard";

const focusAreas = [
  "Full Stack Development",
  "Data Structures & Algorithms",
  "System Design",
  "Cloud & AWS",
];

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl px-6 py-32"
    >
      <div className="grid gap-20 lg:grid-cols-2">

        {/* Left Side */}
        <div>

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
            About
          </p>

          <h2 className="mt-6 text-5xl font-semibold text-white">
            Engineering with
            <br />
            curiosity.
            <br />
            Building with purpose.
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
           I'm Anjali Kumari, a Software Engineer passionate about building scalable, efficient,
            and user-focused web applications. I enjoy turning ideas into practical solutions and 
            solving real-world problems through thoughtful engineering and clean, maintainable code.
            <br />
            <br />

             I continuously strengthen my problem-solving skills by practicing Data Structures and Algorithms and 
             solving coding challenges on platforms like LeetCode. I’m always eager to learn modern technologies,
              explore new tools, and improve my technical expertise while building reliable and impactful software.
          </p>

        </div>

        {/* Right Side */}
        <div>

          <h3 className="mb-8 text-2xl font-semibold text-white">
            Current Focus
          </h3>

          <div className="grid gap-5">

            {focusAreas.map((item) => (
              <FocusCard
                key={item}
                title={item}
              />
            ))}

          </div>

          {/* Achievement */}
          <div className="mt-10">

            <h3 className="mb-6 text-2xl font-semibold text-white">
              Achievement
            </h3>

            <AchievementCard />

          </div>

        </div>

      </div>
    </section>
  );
}