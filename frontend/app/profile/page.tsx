import Navbar from "@/components/Navbar";
import ProfileView from "@/components/ProfileView";

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <ProfileView />
    </div>
  );
}
