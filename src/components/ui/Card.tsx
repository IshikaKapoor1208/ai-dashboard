import { ReactNode } from "react";
import { StaggerGroup, StaggerItem } from "./Reveal";

type CardProps = {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Card({
  title,
  subtitle,
  action,
  children,
  className = "",
}: CardProps) {
  return (
    <section
      className={`group rounded-[28px] border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.05] ${className}`}
    >
      {(title || subtitle || action) && (
        <div className="mb-6 flex items-start justify-between gap-4">
          <StaggerGroup className="flex-1" staggerChildren={0.07} amount={0.15}>
            {title ? (
              <StaggerItem>
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {title}
                </h3>
              </StaggerItem>
            ) : null}
            {subtitle ? (
              <StaggerItem>
                <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
              </StaggerItem>
            ) : null}
          </StaggerGroup>
          {action ? <div>{action}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}
