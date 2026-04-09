"use client";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { MessageSquare } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useTranslation } from "@/lib/i18n";

export function FloatingEnquiryButton() {
  const { t } = useTranslation();

  return (
    <Dialog>
      <div className="fixed bottom-6 right-24 z-50">
        <DialogTrigger asChild>
          <Button size="lg" className="rounded-full h-16 w-16 shadow-lg">
            <MessageSquare className="h-6 w-6" />
            <span className="sr-only">Open enquiry form</span>
          </Button>
        </DialogTrigger>
      </div>

      <DialogContent className="sm:max-w-[825px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("contact.us")}</DialogTitle>
          <DialogDescription>
            We're here to help with all your Dubai real estate needs.
          </DialogDescription>
        </DialogHeader>

        <EnquiryForm title="" description="" compact />
      </DialogContent>
    </Dialog>
  );
}
