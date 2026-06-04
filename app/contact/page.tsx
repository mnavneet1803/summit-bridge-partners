import { Suspense } from "react";
import { createMetadata } from "@/lib/metadata";
import { ContactPageContent } from "@/components/marketing/ContactPageContent";

export const metadata = createMetadata({
  title: "Contact Us",
  description:
    "Book a free consultation with our Edmonton team. We reply within one business day. Serving Edmonton, greater area, and Alberta.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <Suspense>
      <ContactPageContent />
    </Suspense>
  );
}
