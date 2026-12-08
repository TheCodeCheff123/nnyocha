import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="hero-surface relative grid min-h-[80vh] place-items-center overflow-hidden rounded-[28px] px-6 pt-28 pb-16 text-center text-white sm:rounded-[40px]">
        <div aria-hidden className="grid-lines absolute inset-0" />
        <div className="relative">
          <p className="font-display text-[clamp(6rem,18vw,12rem)] text-white/15">404</p>
          <h1 className="font-display -mt-6 text-[clamp(2rem,4vw,3rem)]">This page hasn&rsquo;t been funded yet.</h1>
          <p className="mx-auto mt-4 max-w-md text-white/75">
            The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/" variant="ember" arrow>Back to home</Button>
            <Button href="/researchers" variant="leaf">For researchers</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
