import { Camera } from "lucide-react";

interface LogoProps {
  tone?: "dark" | "light";
}

export function Logo({ tone = "dark" }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-secondary to-primary text-white shadow-sm"
      >
        <Camera className="size-5" />
      </span>
      <span
        className={`text-xl font-semibold tracking-tight ${
          tone === "light" ? "text-white" : "text-foreground"
        }`}
      >
        PicNest
      </span>
    </div>
  );
}
