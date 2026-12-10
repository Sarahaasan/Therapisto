import Hero from "./Hero";
import MatchingDoctors from "./MatchingDoctors";
import DoctorsSection from "./DoctorsSection";
import ToolsSection from "./ToolsSection";
import Statistics from "./Statistics";

const Home = () => {
  return (
    <>
      <Hero />
      <MatchingDoctors />
      <DoctorsSection />
      <ToolsSection />
      <Statistics />
    </>
  );
};

export default Home;