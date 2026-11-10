import { CONFIG } from "../config";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-sparkles" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>·</i></div>
      <div className="hero-copy">
        <p className="eyebrow"><span className="sparkle">✦</span> Today is all about you <span className="sparkle">✦</span></p>
        <h1>Happy birthday,<br /><em>{CONFIG.herName}</em></h1>
        <p className="hero-text">I made you a little place full of the things I love most: your smile, our memories, and all the songs that feel like us.</p>
        <a className="button button-primary" href="#letter">Come inside <span>↓</span></a>
      </div>
      <div className="hero-art" aria-label="A couple watching the sunset together by the river">
        <figure className="cover-frame">
          <img className="cover-photo" src="assets/cover.jpg" alt="An illustrated couple sitting together by a river at sunset, with a Better Together note" fetchPriority="high" />
          <figcaption className="cover-caption"><span>OUR LITTLE WORLD</span><span>♡</span><span>BETTER TOGETHER</span></figcaption>
        </figure>
        <span className="cover-sparkle sparkle-a" aria-hidden="true">✦</span><span className="cover-sparkle sparkle-b" aria-hidden="true">✧</span>
      </div>
      <a className="scroll-note" href="#letter">SCROLL A LITTLE <span>↓</span></a>
    </section>
  );
}
