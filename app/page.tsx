import { Hero } from "@/components/Hero";
import { QuestionsSection } from "@/components/QuestionsSection";
import { BlogsSection } from "@/components/BlogsSection";
import { AboutUsSection } from "@/components/AboutUsSection";
import { ActiveUsersSection } from "@/components/ActiveUsersSection";

export default function Home() {
  return (
    <main className="flex-1 selection:bg-[#116466]/15 selection:text-[#116466] dark:selection:bg-[#4ecdc4]/20 dark:selection:text-[#4ecdc4] font-sans">
      <Hero />
      <AboutUsSection />
      <QuestionsSection />
      <BlogsSection />
      <ActiveUsersSection />
    </main>
  );
}
