import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { DigitalTwinChat } from "@/components/DigitalTwinChat";

function App() {
  return (
    <Layout>
      <Hero />
      <Projects />
      <DigitalTwinChat />
    </Layout>
  );
}

export default App;
