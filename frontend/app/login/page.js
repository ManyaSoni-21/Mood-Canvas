import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Login() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="mt-4">Log in to your account.</p>
      </main>
      <Footer />
    </div>
  );
}