import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: string
  description?: string
  center?: boolean
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeading({
  title,
  description,
  center = false,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", center && "text-center", className)}>
      <h2 className={cn("font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4", titleClassName)}>
        {title}
      </h2>
      {description && (
        <p className={cn("text-lg text-muted-foreground max-w-3xl", center && "mx-auto", descriptionClassName)}>
          {description}
        </p>
      )}
    </div>
  )
}

