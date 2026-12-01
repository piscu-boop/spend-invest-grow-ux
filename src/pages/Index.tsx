import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { Standard } from "@/components/home/Standard";
import { NewLogic } from "@/components/home/NewLogic";
import { Benefits } from "@/components/home/Benefits";
import { Technology } from "@/components/home/Technology";
import { Dream } from "@/components/home/Dream";
import { Ecosystem } from "@/components/home/Ecosystem";
import { PressHighlights } from "@/components/home/PressHighlights";
import { People } from "@/components/home/People";
import { LetsTalk } from "@/components/home/LetsTalk";

interface IndexProps {
  onOpenBeta: () => void;
}

const Index: React.FC<IndexProps> = ({ onOpenBeta }) => {
  return (
    <div className="min-h-screen bg-ic-bg font-sans text-ic-text">
      <Navigation onOpenBeta={onOpenBeta} />
      <Hero />
      <Standard />
      <Dream />
      <NewLogic />
      <Benefits />
      <Technology />
      <Ecosystem />
      <PressHighlights />
      <People />
      <LetsTalk />
      <Footer />
    </div>
  );
};

export default Index;
