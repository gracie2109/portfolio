import PageShell from "@/components/layout/PageShell";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Resume from "@/components/sections/Resume";
import Footer from "@/components/sections/Footer";
import { getPublicData } from "@/services/publicDataServer";
import type { ResumeRow } from "@/services/resumeService";
import { getCvOptions } from "@/utils/resumeDownload";

interface ContactLink {
  id: string;
  href: string;
  label: string;
  data_type?: string;
  icon?: string;
  name?: string;
}

export default async function Home() {
  const [contactLinks, resumes] = await Promise.all([
    getPublicData<ContactLink>("contacts"),
    // A missing CV only hides the download buttons, it must not break the page.
    getPublicData<ResumeRow>("resume", { orderBy: "name" }).catch(() => []),
  ]);
  const cvOptions = getCvOptions(resumes);

  return (
    <PageShell>
      <Navbar cvOptions={cvOptions} />
      <main>
        <Hero cvOptions={cvOptions} />
        <About />
        <Skills />
        <Experience />
        <Contact contactLinks={contactLinks} />
        <Resume />
      </main>
      <Footer />
    </PageShell>
  );
}
