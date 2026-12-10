import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  prepareDioramaLayers,
  type DioramaLayerUrls,
} from './diorama/prepareDioramaLayers';

const HERO_ARTWORK_SRC = '/assets/aistudio/hero-bangladesh-diorama.webp';

interface BangladeshHeroDioramaProps {
  /** Ref to the parent hero section so mouse movement anywhere over the hero drives 3D tilt */
  heroSectionRef?: RefObject<HTMLElement | null>;
  altText?: string;
}

/**
 * Living 3D Diorama Hero Artwork built directly from `/assets/aistudio/hero-bangladesh-diorama.webp`.
 *
 * - Renders an instant, crisp WebP LCP hero image (< 250 KB) with explicit 1800x600 dimensions.
 * - On desktop fine-pointer devices without reduced motion, asynchronously extracts depth layers
 *   during idle time for smooth 60fps river/boat/cloud parallax.
 * - On mobile / touch / reduced-motion viewports, skips heavy main-thread Canvas pixel slicing
 *   and renders the single lightweight WebP panorama directly.
 */
export function BangladeshHeroDiorama({
  heroSectionRef,
  altText = 'বাংলাদেশের ঐতিহ্যবাহী দুর্গ, পাহাড়, নদী, নৌকা, সুন্দরবন, জাতীয় সংসদ, সমুদ্রসৈকত ও গ্রামীণ দৃশ্য',
}: BangladeshHeroDioramaProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltRootRef = useRef<HTMLDivElement | null>(null);
  const panFrameRef = useRef<HTMLDivElement | null>(null);

  // Per-layer GPU-composited refs (zero React re-renders during 60fps animation)
  const skyRef = useRef<HTMLImageElement | null>(null);
  const cloudsRef = useRef<HTMLImageElement | null>(null);
  const cloudWispRef = useRef<SVGSVGElement | null>(null);
  const midHorizonRef = useRef<HTMLImageElement | null>(null);
  const mangrovesBeachRef = useRef<HTMLImageElement | null>(null);
  const mangroveCanopyRef = useRef<HTMLImageElement | null>(null);
  const beachWave1Ref = useRef<SVGGElement | null>(null);
  const beachWave2Ref = useRef<SVGGElement | null>(null);
  const riverRef = useRef<HTMLImageElement | null>(null);
  const riverShimmer1Ref = useRef<SVGGElement | null>(null);
  const riverShimmer2Ref = useRef<SVGGElement | null>(null);
  const smallBoatRef = useRef<HTMLImageElement | null>(null);
  const largeBoatRef = useRef<HTMLImageElement | null>(null);
  const villageRef = useRef<HTMLImageElement | null>(null);
  const rightPalmRef = useRef<HTMLImageElement | null>(null);
  const bottomLeftHyacinthRef = useRef<HTMLImageElement | null>(null);
  const topLeftLeavesRef = useRef<HTMLImageElement | null>(null);

  const [layers, setLayers] = useState<DioramaLayerUrls | null>(null);
  const [disableLayeredEngine, setDisableLayeredEngine] = useState(true);

  // 1. Track prefers-reduced-motion and mobile/touch viewports safely on client
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const sync = () => {
      const shouldDisable =
        reducedMq.matches || coarseMq.matches || window.innerWidth < 768;
      setDisableLayeredEngine(shouldDisable);
    };
    sync();
    reducedMq.addEventListener('change', sync);
    coarseMq.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      reducedMq.removeEventListener('change', sync);
      coarseMq.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  // 2. On desktop, asynchronously extract crisp feathered diorama layers once idle
  useEffect(() => {
    if (disableLayeredEngine || typeof window === 'undefined') {
      setLayers(null);
      return;
    }

    let cancelled = false;
    let activeUrls: DioramaLayerUrls | null = null;
    let idleCallbackId: number | null = null;
    let timeoutId: number | null = null;

    const img = new Image();
    img.decoding = 'async';

    const handleLoad = async () => {
      try {
        const prepared = await prepareDioramaLayers(img);
        if (cancelled) {
          prepared.dispose();
          return;
        }
        const allValid = Boolean(
          prepared.skyBackplate &&
            prepared.cloudsOverlay &&
            prepared.midHorizon &&
            prepared.mangrovesBeach &&
            prepared.mangroveCanopy &&
            prepared.riverClean &&
            prepared.smallBoat &&
            prepared.largeBoat &&
            prepared.foregroundVillage &&
            prepared.rightPalmCanopy &&
            prepared.bottomLeftHyacinth &&
            prepared.topLeftLeaves
        );
        if (!allValid) {
          prepared.dispose();
          return;
        }
        activeUrls = prepared;
        setLayers(prepared);
      } catch {
        // Gracefully remain on the crisp still WebP hero image if canvas extraction fails
      }
    };

    const startLoad = () => {
      if (cancelled) return;
      img.src = HERO_ARTWORK_SRC;
      if (img.complete && img.naturalWidth > 0) {
        void handleLoad();
      } else {
        img.addEventListener('load', handleLoad, { once: true });
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      idleCallbackId = window.requestIdleCallback(startLoad, { timeout: 350 });
    } else {
      timeoutId = window.setTimeout(startLoad, 80);
    }

    return () => {
      cancelled = true;
      if (idleCallbackId !== null && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleCallbackId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      img.removeEventListener('load', handleLoad);
      if (activeUrls) {
        activeUrls.dispose();
      }
    };
  }, [disableLayeredEngine]);

  // 3. Single 60fps requestAnimationFrame diorama engine (desktop only when layers are active)
  useEffect(() => {
    if (!layers || disableLayeredEngine || typeof window === 'undefined') return;

    const stageEl = stageRef.current;
    if (!stageEl) return;

    const pointerTargetEl = heroSectionRef?.current ?? stageEl;
    const coarsePointerMq = window.matchMedia('(pointer: coarse)');

    let isMobileMode = window.innerWidth < 768 || coarsePointerMq.matches;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId: number | null = null;
    let lastTs = 0;
    let elapsed = 0;

    // Smoothly interpolated mouse & scroll states
    let targetMx = 0;
    let targetMy = 0;
    let curMx = 0;
    let curMy = 0;

    let targetScroll = 0;
    let curScroll = 0;

    const updateModeAndScroll = () => {
      isMobileMode = window.innerWidth < 768 || coarsePointerMq.matches;
      const rect = stageEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerRatio = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.85);
      targetScroll = Math.max(-1, Math.min(1, centerRatio));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isMobileMode || e.pointerType === 'touch') return;
      const rect = pointerTargetEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMx = Math.max(-1, Math.min(1, nx));
      targetMy = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
    };

    const handleScroll = () => {
      const rect = stageEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const centerRatio = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.85);
      targetScroll = Math.max(-1, Math.min(1, centerRatio));
    };

    const renderFrame = (ts: number) => {
      rafId = null;
      if (!isVisible || !isTabVisible) return;

      if (lastTs === 0) lastTs = ts;
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      elapsed += dt;

      // Frame-rate independent exponential lerp
      const mouseLerp = 1 - Math.exp(-dt * 5.2);
      const scrollLerp = 1 - Math.exp(-dt * 6.5);

      if (isMobileMode) {
        // Gentle automatic breathing parallax on mobile (no mouse, no device orientation permission)
        targetMx = Math.sin(elapsed * 0.24) * 0.48;
        targetMy = Math.cos(elapsed * 0.19) * 0.22;
      }

      curMx += (targetMx - curMx) * mouseLerp;
      curMy += (targetMy - curMy) * mouseLerp;
      curScroll += (targetScroll - curScroll) * scrollLerp;

      const stageW = stageEl.clientWidth || 1200;
      const stageH = stageEl.clientHeight || 420;
      const naturalW = stageH * 3; // Exact 3:1 panorama ratio
      const overflowX = Math.max(0, naturalW - stageW);

      // Mobile responsive un-squeezed pan centered around Fort + Large Boat + Parliament (~38.5% X)
      // Desktop keeps the full 3:1 panorama cleanly centered without auto-panning
      if (panFrameRef.current) {
        if (overflowX > 4) {
          if (isMobileMode) {
            const baseOffset = -(naturalW * 0.385 - stageW * 0.5);
            const minOffset = -(naturalW - stageW);
            const maxOffset = 0;
            const panAmp = Math.min(overflowX * 0.28, stageW * 0.22);
            const autoPan = Math.sin(elapsed * 0.22) * panAmp;
            const clampedX = Math.max(minOffset, Math.min(maxOffset, baseOffset + autoPan));
            panFrameRef.current.style.transform = `translate3d(${clampedX.toFixed(2)}px, 0, 0)`;
          } else {
            panFrameRef.current.style.transform = `translate3d(${(-overflowX * 0.5).toFixed(2)}px, 0, 0)`;
          }
        } else {
          panFrameRef.current.style.transform = 'translate3d(0, 0, 0)';
        }
      }

      // Subtle luxury 3D perspective tilt on the whole diorama stage (desktop)
      const scaleBuffer = 1.085; // > 1.05 so no empty border ever appears during mouse tilt or scroll
      const tiltY = isMobileMode ? 0 : curMx * 2.1;
      const tiltX = isMobileMode ? 0 : -curMy * 1.4;
      if (tiltRootRef.current) {
        tiltRootRef.current.style.transform = `perspective(1250px) rotateX(${tiltX.toFixed(3)}deg) rotateY(${tiltY.toFixed(3)}deg) scale3d(${scaleBuffer}, ${scaleBuffer}, 1)`;
      }

      // Depth-scaled displacement helpers mathematically bounded inside scaleBuffer
      const pxScale = Math.max(0.55, Math.min(1.05, stageW / 1200));
      const mx = curMx * 25 * pxScale;
      const my = curMy * 7.5 * pxScale;
      const sc = curScroll * 14 * pxScale;

      // Helper for each depth layer
      const moveLayer = (
        el: HTMLElement | SVGElement | null,
        depth: number,
        extraX = 0,
        extraY = 0,
        rotateDeg = 0,
      ) => {
        if (!el) return;
        // Foreground (depth=1.0) moves most; background (depth=0.14) moves least
        const x = -mx * depth + extraX;
        const y = -my * depth + sc * (0.52 - depth) * 1.35 + extraY;
        if (rotateDeg !== 0) {
          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotateDeg.toFixed(3)}deg)`;
        } else {
          el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        }
      };

      // Layer 0: Sky & Seamless Backplate (depth 0.14)
      moveLayer(skyRef.current, 0.14);

      // Layer 0B: Clouds slow natural drift (depth 0.22)
      const cloudDrift = Math.sin(elapsed * 0.11) * 7.5 * pxScale;
      moveLayer(cloudsRef.current, 0.22, cloudDrift, Math.cos(elapsed * 0.09) * 1.2);
      if (cloudWispRef.current) {
        const wispDrift = ((elapsed * 4.5) % 160) - 80;
        cloudWispRef.current.style.transform = `translate3d(${(-mx * 0.24 + wispDrift * pxScale).toFixed(2)}px, ${(-my * 0.24 + sc * 0.35).toFixed(2)}px, 0)`;
      }

      // Layer 1: Historic Fort, Green Hill, City Skyline, Parliament & Tall Tower (depth 0.36)
      moveLayer(midHorizonRef.current, 0.36);

      // Layer 2: Mangroves & Sea Beach (depth 0.54)
      moveLayer(mangrovesBeachRef.current, 0.54);

      // Layer 2B: Subtle mangrove leaf canopy breeze sway (depth 0.55)
      const mangroveSway = Math.sin(elapsed * 0.85 + 0.4) * 0.38;
      const mangroveShiftX = Math.sin(elapsed * 0.7) * 1.4 * pxScale;
      moveLayer(mangroveCanopyRef.current, 0.55, mangroveShiftX, 0, mangroveSway);

      // Gentle sea beach surf waves (staggered ocean wave glide onto shore)
      if (beachWave1Ref.current) {
        const phase1 = (elapsed * 0.17) % 1;
        const waveEase1 = Math.sin(phase1 * Math.PI);
        const wx1 = -mx * 0.56 + phase1 * 10 * pxScale;
        const wy1 = -my * 0.56 + sc * -0.05 + phase1 * 3.5 * pxScale;
        beachWave1Ref.current.style.transform = `translate3d(${wx1.toFixed(2)}px, ${wy1.toFixed(2)}px, 0)`;
        beachWave1Ref.current.style.opacity = (0.12 + waveEase1 * 0.52).toFixed(3);
      }
      if (beachWave2Ref.current) {
        const phase2 = (elapsed * 0.17 + 0.5) % 1;
        const waveEase2 = Math.sin(phase2 * Math.PI);
        const wx2 = -mx * 0.56 + phase2 * 9 * pxScale;
        const wy2 = -my * 0.56 + sc * -0.05 + phase2 * 3.2 * pxScale;
        beachWave2Ref.current.style.transform = `translate3d(${wx2.toFixed(2)}px, ${wy2.toFixed(2)}px, 0)`;
        beachWave2Ref.current.style.opacity = (0.1 + waveEase2 * 0.48).toFixed(3);
      }

      // Layer 3: Clean Boat-Free River Plane (depth 0.66)
      moveLayer(riverRef.current, 0.66);

      // Soft sunlit river ripples & light shimmer gliding gently across water
      if (riverShimmer1Ref.current) {
        const sx1 = -mx * 0.68 + Math.sin(elapsed * 0.55) * 11 * pxScale;
        const sy1 = -my * 0.68 + sc * -0.18 + Math.cos(elapsed * 0.7) * 1.2;
        riverShimmer1Ref.current.style.transform = `translate3d(${sx1.toFixed(2)}px, ${sy1.toFixed(2)}px, 0)`;
        riverShimmer1Ref.current.style.opacity = (0.28 + Math.sin(elapsed * 0.9) * 0.14).toFixed(3);
      }
      if (riverShimmer2Ref.current) {
        const sx2 = -mx * 0.68 - Math.sin(elapsed * 0.45 + 1.4) * 9 * pxScale;
        const sy2 = -my * 0.68 + sc * -0.18 + Math.sin(elapsed * 0.65) * 1.1;
        riverShimmer2Ref.current.style.transform = `translate3d(${sx2.toFixed(2)}px, ${sy2.toFixed(2)}px, 0)`;
        riverShimmer2Ref.current.style.opacity = (0.24 + Math.cos(elapsed * 0.8 + 0.8) * 0.13).toFixed(3);
      }

      // Layer 4A: Small boat drifting smoothly in the OPPOSITE direction (leftward) + gentle water bob
      const smallDriftX = -Math.sin(elapsed * 0.21 + 0.4) * 26 * pxScale;
      const smallBobY = Math.sin(elapsed * 1.48 + 1.2) * 1.45 * pxScale;
      const smallRock = Math.cos(elapsed * 1.05 + 0.6) * 0.48;
      moveLayer(smallBoatRef.current, 0.74, smallDriftX, smallBobY, smallRock);

      // Layer 4B: Large boat + standing boatman + bamboo pole + passenger moving TOGETHER as ONE group
      // Smooth continuous sine glide along the river (no jump, no loop snap), gentle vertical bob & natural rock
      const largeGlideX = (Math.sin(elapsed * 0.18) * 34 + 8) * pxScale;
      const largeBobY = Math.sin(elapsed * 1.28) * 2.4 * pxScale;
      const largeRock = Math.sin(elapsed * 0.92 + 0.45) * 0.82;
      moveLayer(largeBoatRef.current, 0.85, largeGlideX, largeBobY, largeRock);

      // Layer 5A: Foreground bottom-right village meadow, path, house, farmer, villager & cow (depth 1.00)
      moveLayer(villageRef.current, 1.0);

      // Layer 5B: Right coconut palm canopy swaying gently in the coastal breeze (depth 1.02)
      const palmSway = Math.sin(elapsed * 0.88 + 0.9) * 1.15;
      moveLayer(rightPalmRef.current, 1.02, 0, 0, palmSway);

      // Layer 5C: Bottom-left water hyacinth foreground cluster (depth 0.96)
      const hyacinthFloat = Math.sin(elapsed * 1.05 + 2.1) * 1.1 * pxScale;
      moveLayer(bottomLeftHyacinthRef.current, 0.96, 0, hyacinthFloat);

      // Layer 5D: Top-left overhanging sunlit leaves gently swaying in the breeze (depth 1.06)
      const leafSway = Math.sin(elapsed * 0.82) * 1.25;
      moveLayer(topLeftLeavesRef.current, 1.06, 0, 0, leafSway);

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId === null && isVisible && isTabVisible) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(stageEl);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    updateModeAndScroll();
    pointerTargetEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    pointerTargetEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateModeAndScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      pointerTargetEl.removeEventListener('pointermove', handlePointerMove);
      pointerTargetEl.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateModeAndScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [layers, disableLayeredEngine, heroSectionRef]);

  return (
    <div
      ref={stageRef}
      className="diorama-stage diorama-sky-blend relative w-full overflow-hidden h-[275px] sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[510px] 2xl:h-[540px]"
    >
      {/* Responsive un-squeezed 3:1 panoramic camera wrapper */}
      <div
        ref={panFrameRef}
        className="diorama-pan-frame relative h-full min-w-full aspect-[3/1]"
      >
        <div
          ref={tiltRootRef}
          className="diorama-tilt-root relative h-full w-full"
        >
          {/* Instant SSR / LCP & mobile/reduced-motion image: optimized < 250 KB WebP */}
          {(!layers || disableLayeredEngine) && (
            <img
              src={HERO_ARTWORK_SRC}
              alt={altText}
              width={1800}
              height={600}
              decoding="async"
              fetchPriority="high"
              className="diorama-layer h-full w-full object-cover object-[38%_50%] lg:object-center"
            />
          )}

          {/* Multi-layer Living 3D Diorama (desktop fine-pointer only) */}
          {layers && !disableLayeredEngine && (
            <>
              {/* Layer 0: Seamless Sky & Boat-Free Backplate (depth 0.14) */}
              <img
                ref={skyRef}
                src={layers.skyBackplate}
                alt={altText}
                width={1800}
                height={600}
                draggable={false}
                className="diorama-layer"
              />

              {/* Layer 0B: Soft drifting clouds layer (depth 0.22) */}
              <img
                ref={cloudsRef}
                src={layers.cloudsOverlay}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer opacity-65"
              />

              {/* Subtle translucent atmospheric cloud wisps drifting gently across the upper sky */}
              <svg
                ref={cloudWispRef}
                viewBox="0 0 1800 600"
                fill="none"
                aria-hidden="true"
                className="diorama-layer opacity-35"
              >
                <defs>
                  <radialGradient id="diorama-wisp" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <ellipse cx="420" cy="86" rx="135" ry="28" fill="url(#diorama-wisp)" />
                <ellipse cx="990" cy="112" rx="150" ry="30" fill="url(#diorama-wisp)" />
                <ellipse cx="1490" cy="78" rx="125" ry="26" fill="url(#diorama-wisp)" />
              </svg>

              {/* Layer 1: Historic Fort, Green Hill, City Skyline, Parliament & Tall Tower (depth 0.36) */}
              <img
                ref={midHorizonRef}
                src={layers.midHorizon}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer"
              />

              {/* Layer 2: Center Mangrove Forest & Right Sweeping Sea Beach (depth 0.54) */}
              <img
                ref={mangrovesBeachRef}
                src={layers.mangrovesBeach}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer"
              />

              {/* Layer 2B: Sunlit Mangrove Canopy subtle breeze sway (depth 0.55) */}
              <img
                ref={mangroveCanopyRef}
                src={layers.mangroveCanopy}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer diorama-origin-mangrove"
              />

              {/* Gentle animated white surf waves gliding onto the right sea beach */}
              <svg
                viewBox="0 0 1800 600"
                fill="none"
                aria-hidden="true"
                className="diorama-layer"
              >
                <defs>
                  <clipPath id="diorama-beach-clip">
                    <path d="M1355 290C1470 284 1615 290 1720 310C1700 342 1625 378 1485 404L1395 390L1355 290Z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#diorama-beach-clip)">
                  <g ref={beachWave1Ref} className="will-change-transform">
                    <path
                      d="M1445 362C1542 350 1630 330 1672 308"
                      stroke="#FFFFFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeOpacity="0.82"
                    />
                    <path
                      d="M1462 374C1560 361 1646 339 1688 316"
                      stroke="#E0F2FE"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeOpacity="0.68"
                    />
                  </g>
                  <g ref={beachWave2Ref} className="will-change-transform">
                    <path
                      d="M1432 346C1524 335 1612 318 1656 298"
                      stroke="#FFFFFF"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeOpacity="0.72"
                    />
                    <path
                      d="M1480 385C1572 370 1656 346 1696 322"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeOpacity="0.6"
                    />
                  </g>
                </g>
              </svg>

              {/* Layer 3: Clean Boat-Free River Plane (depth 0.66) */}
              <img
                ref={riverRef}
                src={layers.riverClean}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer"
              />

              {/* Subtle sunlit water ripples & light shimmer gliding across the river */}
              <svg
                viewBox="0 0 1800 600"
                fill="none"
                aria-hidden="true"
                className="diorama-layer"
              >
                <defs>
                  <clipPath id="diorama-river-clip">
                    <path d="M0 378H785L865 412H1355L1460 440L1320 515L960 562L710 600H0V378Z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#diorama-river-clip)">
                  <g
                    ref={riverShimmer1Ref}
                    stroke="#FFFFFF"
                    strokeLinecap="round"
                    className="will-change-transform"
                  >
                    <path d="M96 420H186" strokeWidth="1.8" strokeOpacity="0.65" />
                    <path d="M274 446H384" strokeWidth="1.6" strokeOpacity="0.52" />
                    <path d="M775 438H892" strokeWidth="1.7" strokeOpacity="0.62" />
                    <path d="M1085 452H1212" strokeWidth="1.6" strokeOpacity="0.58" />
                    <path d="M465 516H612" strokeWidth="1.9" strokeOpacity="0.55" />
                    <path d="M792 508H935" strokeWidth="1.8" strokeOpacity="0.6" />
                    <path d="M214 554H352" strokeWidth="2.1" strokeOpacity="0.58" />
                    <path d="M625 562H765" strokeWidth="1.9" strokeOpacity="0.54" />
                  </g>
                  <g
                    ref={riverShimmer2Ref}
                    stroke="#FEF3C7"
                    strokeLinecap="round"
                    className="will-change-transform"
                  >
                    <path d="M48 456H155" strokeWidth="2.2" strokeOpacity="0.62" />
                    <path d="M138 492H262" strokeWidth="1.8" strokeOpacity="0.52" />
                    <path d="M685 476H792" strokeWidth="1.5" strokeOpacity="0.45" />
                    <path d="M962 486H1075" strokeWidth="1.6" strokeOpacity="0.48" />
                    <path d="M342 574H478" strokeWidth="1.8" strokeOpacity="0.46" />
                  </g>
                </g>
              </svg>

              {/* Layer 4A: Small Boat drifting smoothly in opposite direction (depth 0.74) */}
              <img
                ref={smallBoatRef}
                src={layers.smallBoat}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer diorama-origin-small-boat"
              />

              {/* Layer 4B: Large Boat + Standing Boatman + Bamboo Pole + Passenger as ONE rigid group (depth 0.85) */}
              <img
                ref={largeBoatRef}
                src={layers.largeBoat}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer diorama-origin-large-boat"
              />

              {/* Layer 5A: Bottom-right Foreground Meadow, Path, Village House, Farmer, Villager & Cow (depth 1.00) */}
              <img
                ref={villageRef}
                src={layers.foregroundVillage}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer"
              />

              {/* Layer 5B: Right-edge Coconut Palm Canopy gently swaying in breeze (depth 1.02) */}
              <img
                ref={rightPalmRef}
                src={layers.rightPalmCanopy}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer diorama-origin-right-palm"
              />

              {/* Layer 5C: Bottom-left Foreground Water Hyacinth Cluster (depth 0.96) */}
              <img
                ref={bottomLeftHyacinthRef}
                src={layers.bottomLeftHyacinth}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer"
              />

              {/* Layer 5D: Top-left Overhanging Sunlit Leaves swaying gently in breeze (depth 1.06) */}
              <img
                ref={topLeftLeavesRef}
                src={layers.topLeftLeaves}
                alt=""
                width={1800}
                height={600}
                aria-hidden="true"
                draggable={false}
                className="diorama-layer diorama-origin-top-leaves"
              />
            </>
          )}
        </div>
      </div>

      {/* Soft upper atmospheric sky mist bridge for seamless transition into hero header sky */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-[#CFEAFF]/80 via-[#CFEAFF]/25 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
