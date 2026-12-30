import AuthForm from "@/components/AuthForm";
import Navbar from "@/components/Navbar";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main className="flex flex-1 items-center justify-center py-12">
        <AuthForm mode="register" />
      </main>
    </div>
  );
}
