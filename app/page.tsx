import BrowseByGame from "@/components/BrowseByGame";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection"
import LeaderboardPreview from "@/components/LeaderboardPreview";
import RecentWinners from "@/components/RecentWinners";
import SocialStats from "@/components/SocialStats";

export default function Home() {
  return <>
  <HeroSection />
  <BrowseByGame />
  <HowItWorksSection />
  <SocialStats />
  <RecentWinners />
  <LeaderboardPreview />
  </>;
}
