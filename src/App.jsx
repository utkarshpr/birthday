import { useEffect, useRef, useState } from "react";
import { CONFIG } from "./config";
import { useCountdown } from "./hooks/useCountdown";
import { useScrollReveal } from "./hooks/useScrollReveal";
import LockScreen from "./components/LockScreen";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Ribbon from "./components/Ribbon";
import Letter from "./components/Letter";
import Answers from "./components/Answers";
import Story from "./components/Story";
import Gallery from "./components/Gallery";
import Soundtrack from "./components/Soundtrack";
import Wishes from "./components/Wishes";
import Reasons from "./components/Reasons";
import OpenGate from "./components/OpenGate";
import Candle from "./components/Candle";
import Promises from "./components/Promises";
import OpenWhen from "./components/OpenWhen";
import HiddenStars from "./components/HiddenStars";
import ReplyButton from "./components/ReplyButton";
import MidnightReveal from "./components/MidnightReveal";
import Interlude from "./components/Interlude";
import BirthdayBanner from "./components/BirthdayBanner";
import HeartGame from "./components/HeartGame";
import Quiz from "./components/Quiz";
import ScratchCard from "./components/ScratchCard";
import DrawHeart from "./components/DrawHeart";
import WishJar from "./components/WishJar";
import DateWheel from "./components/DateWheel";
import DistanceMap from "./components/DistanceMap";
import NightSky from "./components/NightSky";
import HeartPops from "./components/HeartPops";

const isNight = () => { const h = new Date().getHours(); return h >= 19 || h < 5; };

export default function App() {
  const countdown = useCountdown(CONFIG);
  // "/" is the opening gate, "/home" is the main page.
  const [path, setPath] = useState(() => location.pathname);
  const isHome = path.replace(/\/+$/, "") === "/home";
  useEffect(() => {
    const onPop = () => setPath(location.pathname);
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, []);
  const goHome = () => { history.pushState(null, "", "/home"); setPath("/home"); };
  const [intro, setIntro] = useState(false);
  const [startMusic, setStartMusic] = useState(0);
  const [dark, setDark] = useState(() => { const t = localStorage.getItem("theme"); return t ? t === "dark" : isNight(); });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark && countdown.unlocked);
  }, [dark, countdown.unlocked]);
  useScrollReveal(countdown.unlocked);

  // Midnight moment: only when the clock strikes live (or with ?reveal for testing).
  const wasLocked = useRef(!countdown.unlocked);
  const [reveal, setReveal] = useState(() => new URLSearchParams(location.search).has("reveal"));
  useEffect(() => { if (wasLocked.current && countdown.unlocked && !CONFIG.previewMode) setReveal(true); }, [countdown.unlocked]);

  useEffect(() => { document.title = `A little world for ${CONFIG.herName}`; }, []);
  useEffect(() => { if (countdown.unlocked && !window.location.hash) window.scrollTo(0, 0); }, [countdown.unlocked]);

  if (!countdown.unlocked) return <LockScreen countdown={countdown} />;

  if (!isHome) {
    return (
      <OpenGate onOpen={(music) => { goHome(); setIntro(true); if (music) setStartMusic((n) => n + 1); }} />
    );
  }

  return (
    <div className="site-shell">
      {reveal && <MidnightReveal onDone={() => setReveal(false)} />}
      {intro && <Interlude onDone={() => setIntro(false)} />}
      <HeartPops />
      <HiddenStars />
      {dark && <NightSky />}
      <Header dark={dark} onToggleTheme={() => setDark((d) => { localStorage.setItem("theme", d ? "light" : "dark"); return !d; })} />
      <BirthdayBanner />
      <Hero />
      <Ribbon />
      <Letter />
      <Answers />
      <Story />
      <Gallery />
      <Soundtrack startSignal={startMusic} />
      <Reasons />
      <Promises />
      <OpenWhen />
      <Quiz />
      <HeartGame />
      <ScratchCard />
      <DateWheel />
      <DistanceMap />
      <DrawHeart />
      <WishJar />
      <Candle />
      <Wishes />
      <ReplyButton />
      <footer><span>Made with all my love</span><span className="footer-heart">♥</span><span>just for {CONFIG.herName}</span></footer>
    </div>
  );
}
