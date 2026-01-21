interface SectionHeadingProps {
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ title, description, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <h2 className="font-mono text-xl md:text-2xl font-semibold text-foreground">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-muted-foreground max-w-2xl">
          {description}
        </p>
      )}
    </div>
  );
}
