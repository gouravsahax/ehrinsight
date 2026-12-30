import LandingView from "@/components/LandingView";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <LandingView />
    </div>
  );
}
