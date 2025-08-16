import ParallaxGrid from "@/components/page/ParallaxGrid";
import Hero from "@/sections/Hero";

export default function Home() {
  return (
    <main className="relative">
      <ParallaxGrid />
      <Hero />
    </main>
  );
}

// export default function HomePage() {
//   return (
//     <div>
//       <h1>{t('title')}</h1>
//       <Link href="/about">{t('about')}</Link>
//     </div>
//   );
// }
