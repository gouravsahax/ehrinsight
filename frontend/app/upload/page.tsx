import Navbar from "@/components/Navbar";
import UploadView from "@/components/UploadView";

export default function UploadPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <UploadView />
    </div>
  );
}
