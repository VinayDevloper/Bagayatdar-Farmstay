import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const EXPERIENCES: readonly ExperienceItem[] = [
  {
    id: "food-forest",
    title: "Food Forest & Plantation Tours",
    description:
      "Walk through multi-crop spice forests, betel nut, cashew, coconut, and mango orchards guided by around 20 local farmers.",
    image: "/assets/showcase/scene-02-areca-canopy.jpg",
    alt: "Tall areca nut and coconut plantation canopy in Zolambe",
  },
  {
    id: "river-dip",
    title: "River Dip & Stream Walks",
    description:
      "Relax or take a refreshing dip in the nearby free-flowing natural river and stroll across rustic wooden stream bridges.",
    image: "/assets/showcase/footer-konkan-river.jpg",
    alt: "Quiet natural Konkan river lined with lush green forest",
  },
  {
    id: "forest-trails",
    title: "Biodiversity & Forest Trails",
    description:
      "Join local youth on guided nature walks through Zolambe's forested hills and nearby sacred groves (Devrais).",
    image: "/assets/showcase/scene-03-plantation-walk.jpg",
    alt: "Shaded forest trail winding through Konkan hills and greenery",
  },
  {
    id: "birdwatching",
    title: "Birdwatching & Photography",
    description:
      "Spot and photograph Western Ghats bird species across the Banda and Dodamarg forest belts, including seasonal birding camps.",
    image: "/assets/showcase/scene-05-sahyadri-dusk.jpg",
    alt: "Sahyadri forest hills in Konkan at dusk",
  },
  {
    id: "mud-house-stay",
    title: "100+ Year Old Mud House Stay",
    description:
      "Experience ancestral Konkan living with earthy cow-dung floors, Mangalore-tiled roofs, no TV, and a true digital detox.",
    image: "/assets/showcase/scene-06-mud-house.jpg",
    alt: "Restored 100-year-old mud house exterior surrounded by palms",
  },
  {
    id: "konkani-cuisine",
    title: "Authentic Konkani Cuisine",
    description:
      "Enjoy fresh, farm-to-table vegetarian Malvani meals prepared by women from a local self-help group over open chulha fires.",
    image: "/assets/showcase/scene-04-chulha-meal.jpg",
    alt: "Traditional home-cooked Konkan vegetarian thali on banana leaves",
  },
  {
    id: "dashavatar",
    title: "Dashavatar & Folk Heritage",
    description:
      "During seasonal Roots of Konkan programs, witness traditional Dashavatar folk theatre and village storytelling under our roof.",
    image: "/assets/showcase/scene-08-dashavatar.jpg",
    alt: "Traditional Dashavatar folk performance evening at Bagayatdar",
  },
];

const TOTAL = EXPERIENCES.length;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getCardStep(vw: number) {
  const cardWidth = clamp(vw * 0.58, 560, 820);
  return cardWidth * 1.045;
}

export function ExperiencesCarousel() {
  const stageRef = useRef<HTMLElement | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const activeIndexRef = useRef(0);
  const currentRef = useRef(0);
  const targetRef = useRef(0);
  const didDragRef = useRef(false);

  const scrollToCard = (index: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const clampedIndex = clamp(index, 0, TOTAL - 1);

    if (window.innerWidth <= 820) {
      const cardEl = cardRefs.current[clampedIndex];
      cardEl?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      activeIndexRef.current = clampedIndex;
      setActiveIndex(clampedIndex);
      return;
    }

    const rect = stage.getBoundingClientRect();
    const stageTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    const ratio = TOTAL > 1 ? clampedIndex / (TOTAL - 1) : 0;
    window.scrollTo({
      top: stageTop + ratio * scrollable,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const stage = stageRef.current;
    const arena = arenaRef.current;
    if (!stage || !arena) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;

    const applyVisuals = (pos: number) => {
      const vw = window.innerWidth;
      if (vw <= 820 || prefersReduced) {
        for (let i = 0; i < TOTAL; i++) {
          const card = cardRefs.current[i];
          const overlay = overlayRefs.current[i];
          const img = imgRefs.current[i];
          if (card) {
            card.style.transform = "";
            card.style.opacity = "";
            card.style.zIndex = "";
            card.style.pointerEvents = "";
          }
          if (overlay) {
            overlay.style.opacity = "";
            overlay.style.transform = "";
          }
          if (img) {
            img.style.transform = "";
          }
        }
        return;
      }

      const step = getCardStep(vw);

      for (let i = 0; i < TOTAL; i++) {
        const card = cardRefs.current[i];
        const overlay = overlayRefs.current[i];
        const img = imgRefs.current[i];
        if (!card) continue;

        const offset = i - pos;
        const dist = Math.abs(offset);
        const focus = clamp(1 - dist, 0, 1);
        const eased = focus * focus * (3 - 2 * focus);

        const translateX = offset * step;
        const translateY = (1 - eased) * 14;
        const scale = 0.88 + 0.12 * eased;
        const opacity = dist > 1.85 ? 0 : clamp(0.46 + 0.54 * eased, 0, 1);
        const zIndex = Math.round(10 + eased * 20);

        card.style.transform = `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.style.pointerEvents = dist > 1.4 ? "none" : "auto";

        if (img) {
          const imgScale = 1.05 - 0.05 * eased;
          img.style.transform = `scale(${imgScale.toFixed(4)})`;
        }

        if (overlay) {
          const textOpacity = clamp((eased - 0.18) / 0.82, 0, 1);
          const textLift = (1 - eased) * 18;
          overlay.style.opacity = textOpacity.toFixed(3);
          overlay.style.transform = `translate3d(0, ${textLift.toFixed(1)}px, 0)`;
        }
      }

      const nearest = clamp(Math.round(pos), 0, TOTAL - 1);
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
      }
    };

    const readTarget = () => {
      if (window.innerWidth <= 820 || prefersReduced) {
        applyVisuals(activeIndexRef.current);
        return;
      }
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
      const raw = clamp(-rect.top / scrollable, 0, 1);
      targetRef.current = raw * (TOTAL - 1);
    };

    const tick = () => {
      if (window.innerWidth > 820 && !prefersReduced) {
        const diff = targetRef.current - currentRef.current;
        if (Math.abs(diff) > 0.0008) {
          currentRef.current += diff * 0.16;
          applyVisuals(currentRef.current);
        } else if (currentRef.current !== targetRef.current) {
          currentRef.current = targetRef.current;
          applyVisuals(currentRef.current);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    readTarget();
    currentRef.current = targetRef.current;
    applyVisuals(currentRef.current);
    rafId = window.requestAnimationFrame(tick);

    // Horizontal trackpad / Shift+wheel scrolling mapped 1:1 to carousel cards
    const onArenaWheel = (event: WheelEvent) => {
      if (window.innerWidth <= 820 || prefersReduced) return;

      const isHorizontalIntent =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) * 0.9 ||
        (event.shiftKey && Math.abs(event.deltaY) > 0);
      if (!isHorizontalIntent) return;

      const horizontalDelta =
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;
      if (Math.abs(horizontalDelta) < 0.5) return;

      const rect = stage.getBoundingClientRect();
      const stageTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
      const baseScroll = clamp(window.scrollY, stageTop, stageTop + scrollable);

      const atStart = baseScroll <= stageTop + 1 && horizontalDelta < 0;
      const atEnd =
        baseScroll >= stageTop + scrollable - 1 && horizontalDelta > 0;
      if (atStart || atEnd) return;

      event.preventDefault();

      const step = getCardStep(window.innerWidth);
      const scrollPerPx = scrollable / ((TOTAL - 1) * step);
      const nextScroll = clamp(
        baseScroll + horizontalDelta * scrollPerPx * 1.35,
        stageTop,
        stageTop + scrollable
      );

      window.scrollTo({
        top: nextScroll,
        behavior: "instant" as ScrollBehavior,
      });
    };

    // Mouse drag & touch swipe left/right on desktop arena
    let pointerActive = false;
    let pointerId = -1;
    let startX = 0;
    let startY = 0;
    let startScrollY = 0;
    let startTime = 0;
    let lockedAxis: "x" | "y" | null = null;

    const onPointerDown = (event: PointerEvent) => {
      if (window.innerWidth <= 820 || prefersReduced) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const rect = stage.getBoundingClientRect();
      const stageTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);

      pointerActive = true;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startScrollY = clamp(window.scrollY, stageTop, stageTop + scrollable);
      startTime = performance.now();
      lockedAxis = null;
      didDragRef.current = false;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerActive || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (!lockedAxis) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        lockedAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        if (lockedAxis === "x") {
          didDragRef.current = true;
          setIsDragging(true);
          try {
            arena.setPointerCapture(pointerId);
          } catch {
            // Ignore pointer capture errors on synthetic events
          }
        } else {
          pointerActive = false;
          return;
        }
      }

      if (lockedAxis !== "x") return;

      const rect = stage.getBoundingClientRect();
      const stageTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
      const step = getCardStep(window.innerWidth);
      const scrollPerPx = scrollable / ((TOTAL - 1) * step);

      const nextScroll = clamp(
        startScrollY - dx * scrollPerPx,
        stageTop,
        stageTop + scrollable
      );

      window.scrollTo({
        top: nextScroll,
        behavior: "instant" as ScrollBehavior,
      });
    };

    const endDrag = (event: PointerEvent) => {
      if (!pointerActive || event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = dx / elapsed;

      pointerActive = false;
      setIsDragging(false);

      if (lockedAxis === "x") {
        try {
          if (arena.hasPointerCapture(pointerId)) {
            arena.releasePointerCapture(pointerId);
          }
        } catch {
          // Ignore release errors
        }

        const currentPos = targetRef.current;
        let snapIdx = Math.round(currentPos);
        if (Math.abs(velocity) > 0.35 || Math.abs(dx) > 64) {
          snapIdx = dx < 0 ? Math.ceil(currentPos) : Math.floor(currentPos);
          if (snapIdx === activeIndexRef.current && Math.abs(dx) > 48) {
            snapIdx = activeIndexRef.current + (dx < 0 ? 1 : -1);
          }
        }
        scrollToCard(clamp(snapIdx, 0, TOTAL - 1));

        window.setTimeout(() => {
          didDragRef.current = false;
        }, 60);
      }

      lockedAxis = null;
    };

    // Sync active dot when swiping horizontally on mobile
    const onArenaMobileScroll = () => {
      if (window.innerWidth > 820) return;
      const centerX = arena.scrollLeft + arena.clientWidth / 2;
      let nearest = 0;
      let bestDist = Infinity;
      for (let i = 0; i < TOTAL; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.abs(cardCenter - centerX);
        if (d < bestDist) {
          bestDist = d;
          nearest = i;
        }
      }
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
      }
    };

    const onScroll = () => readTarget();
    const onResize = () => {
      readTarget();
      currentRef.current = targetRef.current;
      applyVisuals(currentRef.current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    arena.addEventListener("wheel", onArenaWheel, { passive: false });
    arena.addEventListener("pointerdown", onPointerDown);
    arena.addEventListener("pointermove", onPointerMove);
    arena.addEventListener("pointerup", endDrag);
    arena.addEventListener("pointercancel", endDrag);
    arena.addEventListener("scroll", onArenaMobileScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      arena.removeEventListener("wheel", onArenaWheel);
      arena.removeEventListener("pointerdown", onPointerDown);
      arena.removeEventListener("pointermove", onPointerMove);
      arena.removeEventListener("pointerup", endDrag);
      arena.removeEventListener("pointercancel", endDrag);
      arena.removeEventListener("scroll", onArenaMobileScroll);
    };
  }, []);

  return (
    <section
      className="exp-stage section-dark"
      id="experiences"
      ref={stageRef}
      data-testid="experiences-section"
    >
      <div className="exp-sticky-viewport">
        <div className="page-width exp-header-row">
          <div className="exp-header-copy">
            <p className="eyebrow eyebrow-light">Things to do</p>
            <h2>What you can do here</h2>
          </div>

          <div className="exp-nav-arrows">
            <button
              type="button"
              className="exp-arrow-btn"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous experience"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              className="exp-arrow-btn"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex === TOTAL - 1}
              aria-label="Next experience"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={arenaRef}
          className={`exp-carousel-arena ${isDragging ? "is-dragging" : ""}`}
          aria-live="polite"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              scrollToCard(activeIndex + 1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              scrollToCard(activeIndex - 1);
            }
          }}
        >
          {EXPERIENCES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`exp-slide-card ${isActive ? "is-active" : ""}`}
                onClick={() => {
                  if (!didDragRef.current && !isActive) {
                    scrollToCard(idx);
                  }
                }}
                data-testid={`experience-card-${idx + 1}`}
              >
                <img
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="exp-slide-image"
                />
                <div className="exp-slide-scrim" aria-hidden="true" />
                <div
                  className="exp-slide-overlay"
                  ref={(el) => {
                    overlayRefs.current[idx] = el;
                  }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="page-width exp-dots-bar"
          role="tablist"
          aria-label="Choose an experience"
        >
          {EXPERIENCES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={item.title}
                className={`exp-dot-btn ${isActive ? "is-active" : ""}`}
                onClick={() => scrollToCard(idx)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
