import Container from "@/components/layout/Container";
import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Resume from "@/components/sections/Resume";
import Process from "@/components/sections/Process";

export default function Home() {
  return (
    <main>
      <Container size="medium">
        <Hero />
      </Container>
      <Container>
        <Statement />
      </Container>
      <Work />
      <Services />
       <Container>
        <Process />
      </Container>
      <About />
      <Resume />
     
    </main>
  );
}