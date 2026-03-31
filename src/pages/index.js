import Head from "next/head";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Impact from "@/components/Impact";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>EduWay – Quality Education for All | SDG 4</title>
        <meta name="description" content="Accessible, engaging online learning for underserved communities – aligned with UN SDG 4." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow pt-16">
          <Hero />
          <Features />
          <Impact />
          <Cta />
        </main>

        <Footer />
      </div>
    </>
  );
}