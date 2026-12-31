import Card from "./components/Card";
import Essentials from "./components/Essentials";
import Featured from "./components/Featured";
import Gear from "./components/Gear";
import HeroSection from "./components/HeroSection";
import Stan from "./components/Stan";
import HomeExtras from "./components/HomeExtras";

export default function Home() {
  return (
    <main className="bg-[#f4f1ea]">
      <HeroSection />
      <Card />
      <Featured />
      <Gear />
      <Stan />
      <Essentials />
      <HomeExtras />
    </main>
  );
}
