interface ContactCardProps {
  title: string;
  value: string;
  href: string;
}

export default function ContactCard({
  title,
  value,
  href,
}: ContactCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/10"
    >
      <div>
        <p className="text-sm uppercase tracking-widest text-gray-500">
          {title}
        </p>

        <h3 className="mt-2 text-lg font-medium text-white">
          {value}
        </h3>
      </div>

      <span className="text-2xl text-blue-400 transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}