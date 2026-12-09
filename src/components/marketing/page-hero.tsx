import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container, Eyebrow } from "./layout";

/** Opening spread for a chapter of the public field guide. */
export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  align = "left",
  children,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line field-desk", className)}>
      <Container className="relative py-20 md:py-28">
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow ? <Eyebrow className="mb-5 animate-fade-up">{eyebrow}</Eyebrow> : null}
          <h1 className="animate-fade-up font-editorial text-5xl leading-[1.03] tracking-[-0.045em] anim-delay-75 md:text-7xl">
            {title}
          </h1>
          {description ? (
            <p
              className={cn(
                "mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-fg-muted anim-delay-150 md:text-xl",
                align === "center" && "mx-auto",
              )}
            >
              {description}
            </p>
          ) : null}
          {actions ? (
            <div
              className={cn(
                "mt-9 flex animate-fade-up flex-wrap items-center gap-3 anim-delay-200",
                align === "center" && "justify-center",
              )}
            >
              {actions}
            </div>
          ) : null}
        </div>
        {children}
      </Container>
    </section>
  );
}
