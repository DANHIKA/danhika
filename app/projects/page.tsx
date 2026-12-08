import Projects from "@/components/sections/projects";
import WhyChooseMe from "@/components/sections/why-choose-me";

export const metadata = {
  title: "Projects — Dan Hika",
  description: "A selection of websites, platforms, and apps I've built.",
};

export default function ProjectsPage() {
  return (
    <main>
      <Projects />
      <WhyChooseMe />
    </main>
  );
}
