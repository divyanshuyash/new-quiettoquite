import { ButtonLink } from "@/components/Button";

export function CTAButtons({
  primary,
  secondary,
  className = ""
}: {
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${className}`}>
      <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
      {secondary ? (
        <ButtonLink href={secondary.href} variant="secondary">
          {secondary.label}
        </ButtonLink>
      ) : null}
    </div>
  );
}
