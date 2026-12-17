import { useEffect, useRef } from "react";

interface WaySlideItem {
  number: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  bgImage: string;
  bgAlt: string;
  bgPosition: string;
  placement: "top-left" | "top-right";
}

const waySlides: readonly WaySlideItem[] = [
  {
    number: "01",
    eyebrow: "01 / 08 · Morning Light",
    title: "Earthy mud craftsmanship",
    subtitle: "Sunbeams through tiled roofs, thick mud walls, and raw timber.",
    bgImage: "/assets/showcase/scene-01-mud-craft.jpg",
    bgAlt:
      "Morning sunbeam shining onto a hammered copper basin atop a raw wood post inside the mud house",
    bgPosition: "center 52%",
    placement: "top-right",
  },
  {
    number: "02",
    eyebrow: "02 / 08 · Above the Farm",
    title: "Under tall areca palms",
    subtitle: "Cool green shade, rustling fronds, and birdsong every morning.",
    bgImage: "/assets/showcase/scene-02-areca-canopy.jpg",
    bgAlt:
      "Tall Konkan areca and coconut palm canopy reaching into the morning sky",
    bgPosition: "center 46%",
    placement: "top-right",
  },
  {
    number: "03",
    eyebrow: "03 / 08 · Guided Walks",
    title: "Walks through the plantation",
    subtitle: "Follow quiet forest trails and see what is growing this season.",
    bgImage: "/assets/showcase/scene-03-plantation-walk.jpg",
    bgAlt:
      "Guests walking under the tall green canopy of the areca and coconut plantation",
    bgPosition: "center 54%",
    placement: "top-left",
  },
  {
    number: "04",
    eyebrow: "04 / 08 · Konkan Kitchen",
    title: "Food from the chulha",
    subtitle: "Wood-fire Konkan meals served fresh on banana leaves.",
    bgImage: "/assets/showcase/scene-04-chulha-meal.jpg",
    bgAlt:
      "Guests seated on woven mats inside the mud-walled room sharing a banana-leaf Konkan meal",
    bgPosition: "center 54%",
    placement: "top-right",
  },
  {
    number: "05",
    eyebrow: "05 / 08 · Sahyadri Horizon",
    title: "Sahyadri hills at dusk",
    subtitle: "Where the Western Ghats meet the quiet green valleys of Konkan.",
    bgImage: "/assets/showcase/scene-05-sahyadri-dusk.jpg",
    bgAlt:
      "Golden sunset glowing across layered green Sahyadri hills near Zolambe",
    bgPosition: "center 58%",
    placement: "top-left",
  },
  {
    number: "06",
    eyebrow: "06 / 08 · The Mud House",
    title: "A 100-year-old mud house",
    subtitle: "Restored with mud, wood, and warm evening light in Zolambe.",
    bgImage: "/assets/showcase/scene-06-mud-house.jpg",
    bgAlt:
      "Restored 100-year-old mud house at Bagayatdar Farmstay glowing warmly at dusk",
    bgPosition: "center 58%",
    placement: "top-left",
  },
  {
    number: "07",
    eyebrow: "07 / 08 · Slow Evenings",
    title: "Phone-free verandah nights",
    subtitle: "Put the phone down, sit on the verandah, and listen to the night.",
    bgImage: "/assets/showcase/scene-07-verandah-night.jpg",
    bgAlt:
      "Warm lantern-lit verandah with wooden lounger and Warli painted mud walls at evening",
    bgPosition: "center 60%",
    placement: "top-left",
  },
  {
    number: "08",
    eyebrow: "08 / 08 · Konkan Culture",
    title: "Nights of Konkan folk art",
    subtitle: "Live Dashavatar performances right under our thatched roof.",
    bgImage: "/assets/showcase/scene-08-dashavatar.jpg",
    bgAlt:
      "Traditional Konkan Dashavatar folk theatre performed under the thatched farmstay verandah",
    bgPosition: "center 54%",
    placement: "top-left",
  },
] as const;

export function WayShowcase() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const bgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const transitions = waySlides.length - 1;
    let targetProgress = 0;
    let currentProgress = 0;
    let rafId = 0;
    let snapTimer: number | undefined;
    let isTouching = false;

    const getTargetFromScroll = () => {
      const stage = stageRef.current;
      const viewport = viewportRef.current;
      if (!stage || !viewport) return 0;

      const maxScroll = stage.offsetHeight - viewport.offsetHeight;
      if (maxScroll <= 0) return 0;

      const scrolled = -stage.getBoundingClientRect().top;
      const raw = Math.max(0, Math.min(1, scrolled / maxScroll));
      return raw * transitions;
    };

    const render = (p: number) => {
      if (progressBarRef.current) {
        const normalized = Math.max(0, Math.min(1, p / transitions));
        progressBarRef.current.style.transform = `scaleX(${normalized.toFixed(
          4
        )})`;
      }

      for (let i = 0; i < waySlides.length; i += 1) {
        const slideEl = slideRefs.current[i];
        const bgEl = bgRefs.current[i];
        const copyEl = copyRefs.current[i];
        if (!slideEl) continue;

        if (i === 0) {
          const exit = Math.max(0, Math.min(1, p));
          const easedExit = exit * exit * (3 - 2 * exit);
          slideEl.style.visibility = exit >= 0.999 ? "hidden" : "visible";
          slideEl.style.clipPath = "inset(0% 0% 0% 0%)";

          if (bgEl) {
            const imgY = -easedExit * 3.5;
            const imgScale = 1.03 + easedExit * 0.03;
            bgEl.style.transform = `translate3d(0, ${imgY.toFixed(
              3
            )}%, 0) scale(${imgScale.toFixed(4)})`;
          }
          if (copyEl) {
            const copyOpacity = Math.max(0, 1 - exit * 2.1);
            copyEl.style.opacity = copyOpacity.toFixed(3);
            copyEl.style.transform = `translate3d(0, ${(-exit * 12).toFixed(
              2
            )}px, 0)`;
          }
          continue;
        }

        const enter = Math.max(0, Math.min(1, p - (i - 1)));
        const exit =
          i < waySlides.length - 1 ? Math.max(0, Math.min(1, p - i)) : 0;

        // Hide scenes completely off-window to keep GPU paint budget razor-light
        if (enter <= 0.0005 || exit >= 0.999) {
          slideEl.style.visibility = "hidden";
          continue;
        }

        slideEl.style.visibility = "visible";

        // Smooth optical clip-path aperture wipe from bottom edge
        const easedEnter = enter * enter * (3 - 2 * enter);
        const easedExit = exit * exit * (3 - 2 * exit);
        const topInset = (1 - easedEnter) * 100;
        slideEl.style.clipPath = `inset(${topInset.toFixed(3)}% 0% 0% 0%)`;

        // Counter-parallax + subtle Ken Burns settle on the inner photograph
        if (bgEl) {
          const imgY = (1 - easedEnter) * 5.5 - easedExit * 3.5;
          const imgScale = 1.09 - easedEnter * 0.06 + easedExit * 0.03;
          bgEl.style.transform = `translate3d(0, ${imgY.toFixed(
            3
          )}%, 0) scale(${imgScale.toFixed(4)})`;
        }

        // Smooth staggered typography handoff once the scene settles into view
        if (copyEl) {
          const enterFade = Math.max(0, Math.min(1, (enter - 0.5) / 0.42));
          const exitFade = Math.max(0, 1 - exit * 2.1);
          const opacity = enterFade * exitFade;
          const translateY = (1 - enterFade) * 14 - exit * 12;
          copyEl.style.opacity = opacity.toFixed(3);
          copyEl.style.transform = `translate3d(0, ${translateY.toFixed(
            2
          )}px, 0)`;
        }
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.0007) {
        currentProgress = targetProgress;
        render(currentProgress);
        rafId = 0;
        return;
      }

      currentProgress += diff * 0.15;
      render(currentProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleSnap = () => {
      if (snapTimer) window.clearTimeout(snapTimer);
      if (isTouching) return;

      snapTimer = window.setTimeout(() => {
        const stage = stageRef.current;
        const viewport = viewportRef.current;
        if (!stage || !viewport || isTouching) return;

        const rect = stage.getBoundingClientRect();
        const maxScroll = stage.offsetHeight - viewport.offsetHeight;
        if (rect.top >= -6 || rect.bottom <= viewport.offsetHeight + 6) return;

        const progress = getTargetFromScroll();
        const nearest = Math.round(progress);
        const distance = Math.abs(progress - nearest);
        if (distance < 0.025) return;

        const stageDocTop = rect.top + window.scrollY;
        const snapY = stageDocTop + (nearest / transitions) * maxScroll;
        window.scrollTo({ top: snapY, behavior: "smooth" });
      }, 170);
    };

    const onScroll = () => {
      targetProgress = getTargetFromScroll();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
      scheduleSnap();
    };

    const onTouchStart = () => {
      isTouching = true;
      if (snapTimer) window.clearTimeout(snapTimer);
    };

    const onTouchEnd = () => {
      isTouching = false;
      scheduleSnap();
    };

    targetProgress = getTargetFromScroll();
    currentProgress = targetProgress;
    render(currentProgress);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (snapTimer) window.clearTimeout(snapTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <section className="way-section" data-testid="way-section">
      <div className="way-intro-band">
        <div className="page-width">
          <div className="section-intro way-intro-header" data-testid="way-intro">
            <div>
              <p className="eyebrow">Why Bagayatdar</p>
              <h2>
                What you&apos;ll <em>find here</em>
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="way-stack-stage" id="way-stack-stage" ref={stageRef}>
        <div className="way-viewport" ref={viewportRef}>
          {waySlides.map((slide, index) => (
            <article
              key={slide.number}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              className={`way-slide way-slide--${slide.placement}`}
              style={{ zIndex: index + 1 }}
              data-testid={`way-card-${slide.number}`}
            >
              <img
                ref={(el) => {
                  bgRefs.current[index] = el;
                }}
                src={slide.bgImage}
                alt={slide.bgAlt}
                className="way-slide-bg"
                style={{ objectPosition: slide.bgPosition }}
                loading="eager"
                decoding="async"
              />
              <div className="way-slide-corner-scrim" aria-hidden="true" />

              <div className="way-slide-inner">
                <div
                  className="way-slide-copy"
                  ref={(el) => {
                    copyRefs.current[index] = el;
                  }}
                >
                  <span className="way-slide-eyebrow">{slide.eyebrow}</span>
                  <h3>{slide.title}</h3>
                  <p className="way-slide-desc">{slide.subtitle}</p>
                </div>
              </div>
            </article>
          ))}

          <div className="way-progress-track" aria-hidden="true">
            <div className="way-progress-fill" ref={progressBarRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
