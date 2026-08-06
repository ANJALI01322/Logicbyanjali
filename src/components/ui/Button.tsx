import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`rounded-xl px-6 py-3 text-sm font-medium transition ${
        variant === "primary"
          ? "bg-blue-600 text-white hover:bg-blue-500"
          : "border border-white/20 text-white hover:bg-white/10"
      }`}
    >
      {children}
    </Link>
  );
}