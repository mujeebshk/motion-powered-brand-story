import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  animate as animateValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Magnetic } from "./motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const INTRO_KEY = "tech-marketics-cinematic-intro";

const rotatingWords = ["ambitious brands.", "bold ideas.", "growing businesses."];

const cards = [
  {
    position: "hero-card-a",
    src: "/images/blog/social-content-strategy.webp",
    label: "Creative strategy",
    rotate: -13,
    depth: 1.15,
    exitX: -180,
    exitY: -100,
    spin: -12,
  },
  {
    position: "hero-card-b",
    src: "/images/blog/social-media-marketing-cover.webp",
    label: "Social-first campaigns",
    rotate: 11,
    depth: 0.85,
    exitX: 170,
    exitY: -120,
    spin: 14,
  },
  {
    position: "hero-card-c",
    src: "/images/blog/gallery-marketing-team.webp",
    label: "Built around your brand",
    rotate: 8,
    depth: 1.3,
    exitX: -220,
    exitY: 40,
    spin: 10,
  },
  {
    position: "hero-card-d",
    src: "/images/blog/paid-social-analytics.webp",
    label: "Performance marketing",
    rotate: -9,
    depth: 1.05,
    exitX: 230,
    exitY: 60,
    spin: -12,
  },
  {
    position: "hero-card-e hero-card-secondary",
    src: "/images/blog/gallery-instagram.webp",
    label: "Content that connects",
    rotate: -7,
    depth: 0.65,
    exitX: -110,
    exitY: 170,
    spin: -14,
  },
  {
    position: "hero-card-f hero-card-secondary",
    src: "/images/blog/measure-social-results.webp",
    label: "Measured growth",
    rotate: 12,
    depth: 0.7,
    exitX: 140,
    exitY: 180,
    spin: 13,
  },
  {
    position: "hero-card-g hero-card-secondary",
    src: "/images/blog/social-media-platforms.webp",
    label: "Every platform, one voice",
    rotate: 14,
    depth: 0.5,
    exitX: -80,
    exitY: -160,
    spin: 16,
  },
  {
    position: "hero-card-h hero-card-secondary",
    src: "/images/blog/social-community.webp",
    label: "Community at the core",
    rotate: -11,
    depth: 0.55,
    exitX: 80,
    exitY: 160,
    spin: -15,
  },
] as const;

type Card = (typeof cards)[number];

type FloatingCardProps = {
  card: Card;
  index: number;
  ready: boolean;
  reduceMotion: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  progress: MotionValue<number>;
};

function FloatingCard({ card, index, ready, reduceMotion, pointerX, pointerY, progress }: FloatingCardProps) {
  const x = useTransform(pointerX, [-1, 1], [-28 * card.depth, 28 * card.depth]);
  const y = useTransform(pointerY, [-1, 1], [-22 * card.depth, 22 * card.depth]);
  const scrollX = useTransform(progress, [0, 1], [0, card.exitX]);
  const scrollY = useTransform(progress, [0, 1], [0, card.exitY]);
  const rotate = useTransform(progress, [0, 1], [card.rotate, card.rotate + card.spin]);
  const opacity = useTransform(progress, [0, 0.72, 1], [1, 0.75, 0]);
  const scale = useTransform(progress, [0, 1], [1, 1.18]);

  return (
    <motion.div
      className={`hero-card ${card.position}`}
      initial={{ opacity: 0, scale: 0.58, filter: "blur(18px)" }}
      animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : undefined}
      transition={{ duration: 1.25, delay: 0.08 + index * 0.055, ease: EASE }}
    >
      <motion.div style={reduceMotion ? undefined : { x, y }} className="h-full w-full">
        <motion.div
          style={reduceMotion ? undefined : { x: scrollX, y: scrollY, rotate, opacity, scale }}
          className="h-full w-full"
        >
          <motion.figure
            className="hero-card-frame"
            animate={reduceMotion ? undefined : { y: [0, index % 2 === 0 ? -11 : 10, 0] }}
            transition={{ duration: 5.8 + (index % 4) * 0.7, repeat: Infinity, ease: "easeInOut", delay: index * 0.24 }}
          >
            <img src={card.src} alt="" loading="eager" draggable={false} />
            <figcaption>
              <span>{card.label}</span>
              <span className="hero-card-index">0{index + 1}</span>
            </figcaption>
          </motion.figure>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function BrandIntro({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const controls = animateValue(0, 100, {
      duration: 1.15,
      ease: EASE,
      onUpdate: (value) => setProgress(Math.round(value)),
    });
    return () => controls.stop();
  }, []);

  return (
    <motion.div
      className="hero-intro"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="hero-intro-mark" aria-label="Tech Marketics">
        <motion.img
          src="/images/tech-marketics-logo.png"
          alt="Tech Marketics"
          initial={{ opacity: 0, scale: 0.88, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.75, ease: EASE }}
        />
      </div>
      <div className="hero-intro-bottom">
        <div>
          <p>Digital experiences in motion</p>
          <div className="hero-intro-track"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.15, ease: EASE }} /></div>
        </div>
        <span>{progress}%</span>
      </div>
      <button type="button" onClick={onComplete} className="hero-intro-skip">Skip intro</button>
    </motion.div>
  );
}

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const [introVisible, setIntroVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [word, setWord] = useState(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.8 });
  const pointerY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.8 });
  const sceneRotateX = useTransform(pointerY, [-1, 1], [2.5, -2.5]);
  const sceneRotateY = useTransform(pointerX, [-1, 1], [-3.5, 3.5]);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.55, 0]);
  const contentBlur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(12px)"]);
  const footerOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  useEffect(() => {
    let timer = 0;
    let seen = false;
    try { seen = sessionStorage.getItem(INTRO_KEY) === "seen"; } catch { /* storage can be unavailable */ }

    if (seen || reduceMotion) {
      setIntroVisible(false);
      setReady(true);
      return;
    }

    document.body.style.overflow = "hidden";
    timer = window.setTimeout(() => {
      setIntroVisible(false);
      setReady(true);
      document.body.style.overflow = "";
      try { sessionStorage.setItem(INTRO_KEY, "seen"); } catch { /* storage can be unavailable */ }
    }, 1450);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => setWord((current) => (current + 1) % rotatingWords.length), 2800);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const completeIntro = () => {
    setIntroVisible(false);
    setReady(true);
    document.body.style.overflow = "";
    try { sessionStorage.setItem(INTRO_KEY, "seen"); } catch { /* storage can be unavailable */ }
  };

  const resetPointer = () => { rawX.set(0); rawY.set(0); };

  return (
    <>
      <AnimatePresence>{introVisible && <BrandIntro onComplete={completeIntro} />}</AnimatePresence>
      <section ref={sectionRef} className="home-cinema" aria-labelledby="home-cinema-title">
        <div
          className="home-cinema-sticky"
          onPointerMove={(event) => {
            if (reduceMotion || event.pointerType === "touch") return;
            const bounds = event.currentTarget.getBoundingClientRect();
            rawX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
            rawY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
          }}
          onPointerLeave={resetPointer}
        >
          <div aria-hidden className="home-cinema-grid" />
          <motion.div aria-hidden className="home-cinema-ambient" animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.55, 0.9, 0.55] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div aria-hidden className="home-cinema-scene" style={reduceMotion ? undefined : { rotateX: sceneRotateX, rotateY: sceneRotateY }}>
            {cards.map((card, index) => (
              <FloatingCard key={card.src} card={card} index={index} ready={ready} reduceMotion={reduceMotion} pointerX={pointerX} pointerY={pointerY} progress={scrollYProgress} />
            ))}
          </motion.div>
          <div aria-hidden className="home-cinema-focus" />

          <motion.div
            className="home-cinema-content"
            style={reduceMotion ? undefined : { y: contentY, scale: contentScale, opacity: contentOpacity, filter: contentBlur }}
          >
            <motion.div
              className="home-cinema-kicker"
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            >
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Digital growth, in motion</span>
            </motion.div>

            <h1 id="home-cinema-title" className="home-cinema-title" aria-label="Tech Marketics">
              {["TECH", "MARKETICS"].map((title, index) => (
                <span key={title} className="home-cinema-word" aria-hidden="true">
                  <motion.span
                    initial={{ y: "115%", rotate: 3 }}
                    animate={ready ? { y: "0%", rotate: 0 } : undefined}
                    transition={{ duration: 1.05, delay: 0.18 + index * 0.1, ease: EASE }}
                  >
                    {title}
                  </motion.span>
                </span>
              ))}
              <motion.sup
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0 }}
                animate={ready ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: 0.85, duration: 0.45, ease: EASE }}
              >®</motion.sup>
            </h1>

            <motion.div
              className="home-cinema-subtitle"
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            >
              <span>Strategy, creative and performance for</span>
              <span className="home-cinema-word-window">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={rotatingWords[word]}
                    initial={{ y: 18, opacity: 0, filter: "blur(5px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -18, opacity: 0, filter: "blur(5px)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    {rotatingWords[word]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.div
              className="home-cinema-actions"
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.66, ease: EASE }}
            >
              <Magnetic>
                <Link to="/contact" className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground transition-shadow hover:glow">
                  Start your growth story <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link to="/work" className="group inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background/60 px-6 text-sm font-semibold text-foreground backdrop-blur-xl transition-colors hover:border-primary">
                  Explore our work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </motion.div>
          </motion.div>

          <motion.div className="home-cinema-footer" style={reduceMotion ? undefined : { opacity: footerOpacity }}>
            <motion.p initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 0.9, duration: 0.8 }}>
              <span className="home-cinema-status" /> Strategy <span>·</span> Creative <span>·</span> Performance
            </motion.p>
            <motion.a href="#industries" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 1, duration: 0.8 }} className="group">
              <span>Scroll to explore</span>
              <span className="home-cinema-scroll-icon"><ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" /></span>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
