import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "../../../shared/components/Logo";

export interface ShowcaseFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface AuthShowcasePanelProps {
  // "dark": texto branco sobre foto escura | "light": texto escuro sobre foto clara
  tone: "dark" | "light";
  // Caminho da imagem de fundo dentro de /public (ex.: "/images/auth-login-hero.svg")
  imageSrc: string;
  heading: ReactNode;
  description: string;
  features: ShowcaseFeature[];
  footerNote?: { icon: LucideIcon; text: string };
}

const TONES = {
  dark: {
    overlay: "bg-linear-to-t from-slate-950/85 via-slate-950/50 to-slate-950/30",
    logo: "light",
    heading: "text-white",
    body: "text-white/80",
    featureTitle: "text-white",
    featureText: "text-white/75",
    iconBox: "bg-white/15 text-white ring-1 ring-white/25",
    note: "bg-white/15 text-white ring-1 ring-white/25",
  },
  light: {
    overlay: "bg-linear-to-b from-white/65 via-white/35 to-primary/25",
    logo: "dark",
    heading: "text-foreground",
    body: "text-foreground/75",
    featureTitle: "text-foreground",
    featureText: "text-foreground/70",
    iconBox: "bg-white/80 text-primary shadow-sm",
    note: "bg-white/60 text-foreground ring-1 ring-white/70",
  },
} as const;

export function AuthShowcasePanel({
  tone,
  imageSrc,
  heading,
  description,
  features,
  footerNote,
}: AuthShowcasePanelProps) {
  const styles = TONES[tone];
  const NoteIcon = footerNote?.icon;

  return (
    <div
      className="relative h-full overflow-hidden bg-slate-300 bg-cover bg-center"
      style={{ backgroundImage: `url(${imageSrc})` }}
    >
      {/* Camada que garante a leitura do texto sobre qualquer foto */}
      <div aria-hidden="true" className={`absolute inset-0 ${styles.overlay}`} />

      <div className="relative flex h-full flex-col justify-between p-12 xl:p-14">
        <Logo tone={styles.logo} />

        <div>
          <h2
            className={`text-4xl font-bold leading-tight tracking-tight ${styles.heading}`}
          >
            {heading}
          </h2>
          <p className={`mt-5 max-w-sm text-base leading-relaxed ${styles.body}`}>
            {description}
          </p>

          <ul className="mt-10 space-y-5">
            {features.map(({ icon: Icon, title, description: text }) => (
              <li key={title} className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${styles.iconBox}`}
                >
                  <Icon className="size-6" />
                </span>
                <div>
                  <p className={`text-sm font-semibold ${styles.featureTitle}`}>{title}</p>
                  <p className={`text-sm ${styles.featureText}`}>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {footerNote && NoteIcon ? (
          <div
            className={`flex items-center gap-3 rounded-2xl p-4 backdrop-blur-sm ${styles.note}`}
          >
            <NoteIcon aria-hidden="true" className="size-6 shrink-0" />
            <p className="text-sm">{footerNote.text}</p>
          </div>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
