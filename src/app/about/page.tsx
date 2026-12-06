import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | MOTION MEDIA — Story, Founder, Vision & Mission",
  description:
    "Discover how Motion Media started in Indore, our 5+ years of production & growth experience, 120+ brands and doctors served, founder Abhishek Vastri, and our vision & mission.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
