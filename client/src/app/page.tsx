import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="mx-auto grid min-h-screen max-w-5xl content-center gap-6 px-6 py-12">
      <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">KrishiHaat</h1>
      <p className="text-lg">Farm-to-home harvest pre-orders.</p>
      <div><Button asChild><a href="#about">About KrishiHaat</a></Button></div>
      <section id="about" className="mt-10 max-w-lg space-y-2 border-t border-border pt-6">
        <h2 className="text-xl font-semibold">How it works</h2>
        <p>Farmer groups list upcoming harvests so buyers can pre-order by the kilogram.</p>
      </section>
    </main>
  );
}
