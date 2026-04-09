import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FloatingEnquiryButton } from "@/components/floating-enquiry-button";
import ChatBot from "@/components/chat-bot";

export default function NotFound() {
  return (
    <div className="flex h-[70vh] w-full flex-col items-center justify-center">
      <h1 className="text-6xl font-serif font-medium mb-4">404</h1>
      <h2 className="text-2xl font-medium mb-6">Page Not Found</h2>
      <p className="text-muted-foreground mb-8 max-w-md text-center">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Button asChild>
          <Link href="/">Return Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Contact us</Link>
        </Button>
      </div>
      <FloatingEnquiryButton />
      <ChatBot />
    </div>
  );
}
