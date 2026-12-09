import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | MOTION MEDIA — Story, Founder, Vision & Mission",
  description:
    "Discover how Motion Media started in Indore in December 2018, our 8+ years of production & growth experience, 500+ clients served, 5,000+ productions delivered, founder Abhishek Vastri, and our vision & mission.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
