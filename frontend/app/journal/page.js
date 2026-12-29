import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Journal() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold">Journal</h1>
        <p className="mt-4">Your thoughts and feelings will be recorded here.</p>
      </main>
      <Footer />
    </div>
  );
}