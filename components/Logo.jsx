import Link from "next/link";

const sizes = {
  sm: 32,
  md: 40,
  lg: 64,
};

export default function Logo({
  size = "sm",
  showText = true,
  href = "/",
  className = "",
  textClassName = "text-xl font-bold",
  variant = "default",
  rounded = "lg",
}) {
  const px = sizes[size] || sizes.sm;
  const roundedClass =
    rounded === "full" ? "rounded-full" : rounded === "none" ? "" : "rounded-lg";

  const markClasses = `inline-flex items-center justify-center shrink-0 ${roundedClass} bg-emerald-600 text-white font-black ${size === "lg" ? "text-2xl" : size === "md" ? "text-xl" : "text-lg"}`;

  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className={markClasses} style={{ width: px, height: px }}>
        TM
      </span>
      {showText && (
        <span
          className={`${textClassName} ${variant === "light" ? "text-white" : "text-slate-950"
            }`}
        >
          TeamManage
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="hover:opacity-90 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
}
