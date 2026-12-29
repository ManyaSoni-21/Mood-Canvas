import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-4">Your mood chart and streak will appear here.</p>
      </main>
      <Footer />
    </div>
  );
}