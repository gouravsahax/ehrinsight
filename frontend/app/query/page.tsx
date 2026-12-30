import Navbar from "@/components/Navbar";
import QueryView from "@/components/QueryView";

export default function QueryPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <QueryView />
    </div>
  );
}
