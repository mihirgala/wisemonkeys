import { Hero } from "@/components/Hero";
import { QuestionsSection } from "@/components/QuestionsSection";
import { BlogsSection } from "@/components/BlogsSection";
import { AboutUsSection } from "@/components/AboutUsSection";
import { ActiveUsersSection } from "@/components/ActiveUsersSection";

export default function Home() {
  return (
    <main className="flex-1 bg-white selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      <Hero />
      <QuestionsSection />
      <BlogsSection />
      <AboutUsSection />
      <ActiveUsersSection />
    </main>
  );
}
