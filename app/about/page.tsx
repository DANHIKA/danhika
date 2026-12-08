import AboutMe from "@/components/sections/about-me";
import Stats from "@/components/sections/stats";
import Quote from "@/components/sections/summary";

export const metadata = {
  title: "About — Dan Hika",
  description: "Business Applications Developer & Full Stack Developer based in Malawi.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutMe />
      <Quote />
      <Stats />
    </main>
  );
}
