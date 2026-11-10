import { useEffect, useState } from "react";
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
import HeartPops from "./components/HeartPops";

export default function App() {
  const countdown = useCountdown(CONFIG);
  const [opened, setOpened] = useState(() => sessionStorage.getItem("gate-opened") === "1");
  const [startMusic, setStartMusic] = useState(0);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark && countdown.unlocked);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark, countdown.unlocked]);
  useScrollReveal(countdown.unlocked);

  useEffect(() => { document.title = `A little world for ${CONFIG.herName}`; }, []);
  useEffect(() => { if (countdown.unlocked && !window.location.hash) window.scrollTo(0, 0); }, [countdown.unlocked]);

  if (!countdown.unlocked) return <LockScreen countdown={countdown} />;

  return (
    <div className="site-shell">
      <HeartPops />
      {!opened && <OpenGate onOpen={(music) => { sessionStorage.setItem("gate-opened", "1"); setOpened(true); if (music) setStartMusic((n) => n + 1); }} />}
      <Header dark={dark} onToggleTheme={() => setDark((d) => !d)} />
      <Hero />
      <Ribbon />
      <Letter />
      <Answers />
      <Story />
      <Gallery />
      <Soundtrack startSignal={startMusic} />
      <Reasons />
      <Wishes />
      <footer><span>Made with all my love</span><span className="footer-heart">♥</span><span>just for {CONFIG.herName}</span></footer>
    </div>
  );
}
