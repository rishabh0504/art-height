import { Card, CardContent } from "@/components/ui/card"
import { Star } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  author: string
  link: string
  rating: number
}

export default function TestimonialCard({
  quote,
  author,
  link,
  rating,
}: TestimonialCardProps) {
  const handleOnClick = () => {
    window.open(link, '_blank');
  }
  return (
    <Card className="h-full transition-all hover:shadow-md">
      <CardContent className="flex h-full flex-col p-6" onClick={handleOnClick}>
        <div className="mb-4 flex">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
              }`}
            />
          ))}
        </div>
        <blockquote className="mb-4 flex-1 text-muted-foreground italic">"{quote}"</blockquote>
        <div>
          <p className="font-semibold">{author}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

