"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

const Garden = dynamic(() => import("@/app/components/garden/Garden"), {
  ssr: false,
  loading: () => <div className="home-garden-loading" />,
});

export default function HomeContent() {
  const router = useRouter();

  return (
    <main className="home-page">
      <section id="top" className="home-garden">
        <Garden onLighthouseClick={() => router.push("/ki")} />
      </section>
    </main>
  );
}
