import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section className="grid grid-cols-1 gap-6 px-6 pb-12 md:grid-cols-3">
          <Card title="Check in with Yourself" description="Pick your mood in one tap and express it." />
          <Card title="Feel it out" description="A space to put feelings into words or doodles." />
          <Card title="A reflection space" description="Get a kind question or poem to help you reflect on your day." buttonText="Try it" />
        </section>
      </main>
      <Footer />
    </div>
  );
}