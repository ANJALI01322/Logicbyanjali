import Monogram from "@/components/branding/Monogram";

export default function HeroVisual() {
  return (
    <div className="relative flex justify-center lg:justify-end">

      {/* Ambient Blue Light */}
      <div className="pointer-events-none absolute -left-16 top-16 h-72 w-72 rounded-full bg-blue-600/20 blur-[110px]" />

      {/* Ambient Violet Light */}
      <div className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-violet-600/15 blur-[110px]" />

      {/* Main Card */}
      <div
        className="
          relative w-full max-w-[380px]
          overflow-hidden rounded-[32px]
          border border-white/10
          bg-[#080D1D]/80
          p-6
          shadow-[0_25px_80px_rgba(0,0,0,0.45)]
          backdrop-blur-xl
          transition-all duration-700
          hover:-translate-y-2
          hover:border-blue-400/25
          hover:shadow-[0_30px_100px_rgba(37,99,235,0.12)]
        "
      >

        {/* Top Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[80px]" />

        {/* Profile Area */}
        <div
          className="
            relative flex h-[420px]
            items-center justify-center
            overflow-hidden rounded-3xl
            border border-white/10
            bg-gradient-to-b
            from-[#0B1530]
            via-[#080D1D]
            to-[#050816]
          "
        >

          {/* Blue Light */}
          <div className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-blue-500/20 blur-[80px]" />

          {/* Violet Light */}
          <div className="pointer-events-none absolute -right-20 bottom-10 h-56 w-56 rounded-full bg-violet-500/15 blur-[80px]" />

          {/* Photo Glow */}
          <div
            className="
              absolute h-[310px] w-[310px]
              rounded-full
              bg-gradient-to-br
              from-blue-500/15
              via-violet-500/10
              to-transparent
              blur-3xl
            "
          />

          {/* Photo Ring */}
          <div
            className="
              relative rounded-full
              bg-gradient-to-br
              from-blue-400
              via-violet-500
              to-blue-500
              p-[2px]
              shadow-[0_0_55px_rgba(59,130,246,0.25)]
            "
          >

            {/* Inner Border */}
            <div className="rounded-full bg-[#080D1D] p-2">

              {/* Profile Image */}
              <div className="overflow-hidden rounded-full border border-white/10">

                <img
                  src="/profile.jpg"
                  alt="Anjali Kumari"
                  className="
                    h-64 w-64
                    object-cover object-center
                    transition-transform
                    duration-700
                    hover:scale-105
                    sm:h-72 sm:w-72
                  "
                />

              </div>

            </div>

          </div>

          {/* Floating Light Accents */}
          <div
            className="
              pointer-events-none
              absolute right-14 top-14
              h-2 w-2 rounded-full
              bg-blue-300
              shadow-[0_0_18px_rgba(96,165,250,0.9)]
            "
          />

          <div
            className="
              pointer-events-none
              absolute bottom-20 left-14
              h-1.5 w-1.5 rounded-full
              bg-violet-300
              shadow-[0_0_15px_rgba(167,139,250,0.9)]
            "
          />

        </div>

        {/* Divider */}
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom Information */}
        <div className="flex items-center justify-between gap-4">

          {/* Text */}
          <div>

            <h3 className="text-xl font-semibold tracking-tight text-white">
              Anjali Kumari
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              Full-Stack Software Engineer
            </p>

            <p
              className="
                mt-4
                text-sm font-medium
                bg-gradient-to-r
                from-blue-400
                to-violet-400
                bg-clip-text
                text-transparent
              "
            >
              Software with Purpose
            </p>

          </div>

          {/* Monogram */}
          <div
            className="
              flex h-[72px] w-[72px]
              shrink-0 items-center justify-center
              rounded-full
              border border-blue-400/20
              bg-gradient-to-br
              from-blue-500/10
              to-violet-500/10
              shadow-[0_0_30px_rgba(59,130,246,0.12)]
              transition-transform
              duration-500
              hover:scale-105
            "
          >
            <Monogram size={60} />
          </div>

        </div>

      </div>

    </div>
  );
}