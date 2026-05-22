"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function HeroLightSpot() {
  const layerRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const spot = spotRef.current;
    const halo = haloRef.current;

    if (!layer || !spot || !halo) {
      return;
    }

    const xTo = gsap.quickTo(spot, "x", {
      duration: 0.75,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(spot, "y", {
      duration: 0.75,
      ease: "power2.out",
    });
    const haloXTo = gsap.quickTo(halo, "x", {
      duration: 1.25,
      ease: "power3.out",
    });
    const haloYTo = gsap.quickTo(halo, "y", {
      duration: 1.25,
      ease: "power3.out",
    });
    const scaleXTo = gsap.quickTo(spot, "scaleX", {
      duration: 0.8,
      ease: "power3.out",
    });
    const scaleYTo = gsap.quickTo(spot, "scaleY", {
      duration: 0.8,
      ease: "power3.out",
    });
    const scaleTo = (v: number) => { scaleXTo(v); scaleYTo(v); };
    const opacityTo = gsap.quickTo(spot, "opacity", {
      duration: 0.8,
      ease: "power3.out",
    });
    const haloOpacityTo = gsap.quickTo(halo, "opacity", {
      duration: 0.9,
      ease: "power3.out",
    });

    const moveSpot = (clientX: number, clientY: number) => {
      const rect = layer.getBoundingClientRect();
      const x = clientX - rect.left - spot.offsetWidth / 2;
      const y = clientY - rect.top - spot.offsetHeight / 2;
      const haloX = clientX - rect.left - halo.offsetWidth / 2;
      const haloY = clientY - rect.top - halo.offsetHeight / 2;

      xTo(x);
      yTo(y);
      haloXTo(haloX);
      haloYTo(haloY);
    };

    const handlePointerMove = (event: PointerEvent) => {
      moveSpot(event.clientX, event.clientY);
      scaleTo(1.18);
      opacityTo(1);
      haloOpacityTo(1);
    };

    const handlePointerLeave = () => {
      scaleTo(1);
      opacityTo(0.92);
      haloOpacityTo(0.9);
    };

    const rect = layer.getBoundingClientRect();
    gsap.set(spot, {
      x: rect.width * 0.66 - spot.offsetWidth / 2,
      y: rect.height * 0.36 - spot.offsetHeight / 2,
      opacity: 0.9,
      scaleX: 1,
      scaleY: 1,
    });
    gsap.set(halo, {
      x: rect.width * 0.62 - halo.offsetWidth / 2,
      y: rect.height * 0.42 - halo.offsetHeight / 2,
      opacity: 0.75,
    });

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    >
      <div
        ref={haloRef}
        className="absolute left-0 top-0 h-[640px] w-[640px] rounded-full blur-3xl will-change-transform sm:h-[880px] sm:w-[880px]"
        style={{
          background:
            "radial-gradient(circle, oklch(0.82 0.2 305 / 0.72) 0%, oklch(0.78 0.2 35 / 0.62) 34%, oklch(0.94 0.15 82 / 0.38) 58%, transparent 76%)",
          mixBlendMode: "multiply",
        }}
      />
      <div
        ref={spotRef}
        className="absolute left-0 top-0 h-[460px] w-[460px] rounded-full blur-2xl will-change-transform sm:h-[640px] sm:w-[640px]"
        style={{
          background:
            "radial-gradient(circle, oklch(1 0.04 90 / 1) 0%, oklch(0.98 0.11 75 / 0.92) 24%, oklch(0.88 0.18 35 / 0.68) 52%, transparent 78%)",
        }}
      />
    </div>
  );
}
