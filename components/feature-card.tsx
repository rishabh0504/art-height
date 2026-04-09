import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  className?: string
}

export default function FeatureCard({ icon, title, description, className }: FeatureCardProps) {
  return (
    <Card className={cn("h-full transition-all hover:shadow-md", className)}>
      <CardContent className="flex h-full flex-col items-center p-6 text-center">
        <div className="mb-4 rounded-full bg-secondary p-3 text-primary">{icon}</div>
        <h3 className="mb-2 font-serif text-xl font-bold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}

