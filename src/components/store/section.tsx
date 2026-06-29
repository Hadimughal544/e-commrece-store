import { cn } from "@/lib/utils";
import { Container } from "./container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  variant?: "default" | "muted";
  id?: string;
}

export function Section({
  children,
  className,
  containerClassName,
  variant = "default",
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-[60px] md:py-20 lg:py-[100px]",
        variant === "muted" ? "bg-surface" : "bg-background",
        className
      )}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
