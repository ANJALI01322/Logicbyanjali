export default function AchievementCard() {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-blue-500/40
        hover:bg-white/10
      "
    >
      {/* Glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-16
          -top-16
          h-40
          w-40
          rounded-full
          bg-blue-500/10
          blur-3xl
          transition-all
          duration-500
          group-hover:bg-blue-500/20
        "
      />

      <div className="relative">

        {/* Header */}
        <div className="flex items-center gap-4">

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              border
              border-blue-400/20
              bg-blue-500/10
              text-lg
              font-bold
              text-blue-400
            "
          >
            LC
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">
              LeetCode
            </h4>

            <p className="text-sm text-gray-500">
              Problem Solving & DSA
            </p>
          </div>

        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4">

          <div
            className="
              rounded-xl
              border
              border-white/10
              bg-[#050816]/60
              p-4
            "
          >
            <p className="text-2xl font-semibold text-white">
              150+
            </p>

            <p className="mt-1 text-xs uppercase tracking-wider text-gray-500">
              Problems Solved
            </p>
          </div>

          <div
            className="
              rounded-xl
              border
              border-white/10
              bg-[#050816]/60
              p-4
            "
          >
            <p className="text-2xl font-semibold text-white">
              100+
            </p>

            <p className="mt-1 text-xs uppercase tracking-wider text-gray-500">
              Day Streak
            </p>
          </div>

        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-6 text-gray-400">
          Consistently practicing Data Structures & Algorithms
          to strengthen problem-solving skills and prepare for
          technical interviews.
        </p>

         <a
  href="https://leetcode.com/u/Anjali0313/"
  target="_blank"
  rel="noopener noreferrer"
  className="
    mt-6
    inline-flex
    items-center
    text-sm
    font-medium
    text-blue-400
    transition-colors
    duration-300
    hover:text-blue-300
  "
>
  View LeetCode Profile
  <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
</a>

      </div>
    </div>
  );
}