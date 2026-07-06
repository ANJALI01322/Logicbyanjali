export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center">
      <div className="max-w-3xl">

        <p className="text-blue-500 uppercase tracking-[0.35em] text-sm font-medium">
          Full Stack Engineer
        </p>

        <h1 className="mt-6 text-6xl font-semibold leading-tight text-white">
          Engineering software
          <br />
          with purpose.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
          I build scalable web applications, intelligent systems,
          and digital experiences that create real impact.
        </p>

        <div className="mt-8 flex flex-wrap gap-4 text-blue-400 text-lg">
          <span>React</span>
          <span>•</span>
          <span>Next.js</span>
          <span>•</span>
          <span>Node.js</span>
          <span>•</span>
          <span>Django</span>
          <span>•</span>
          <span>AWS</span>
          <span>•</span>
          <span>AI</span>
        </div>

      </div>
    </section>
  );
}