"use client";

import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Overview from "@/components/landing/Overview";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <Overview />
      </main>
    </div>
  );
}
