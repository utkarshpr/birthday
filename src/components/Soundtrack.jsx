import { useEffect, useRef, useState } from "react";
import { CONFIG } from "../config";

const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");
const SONGS = CONFIG.songs;

/** Songs without a full-length file fall back to an embed (YouTube, else Spotify 30s preview). */
function EmbedPlayer({ song }) {
  const src = song.youtubeId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(song.youtubeId)}?rel=0&modestbranding=1&playsinline=1`
    : `https://open.spotify.com/embed/track/${encodeURIComponent(song.spotifyId)}?utm_source=generator&theme=0`;
  return <iframe id="music-frame" className={song.youtubeId ? "yt-frame" : undefined} title="Pyaar FM song player" src={src} loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />;
}

export default function Soundtrack({ startSignal = 0 }) {
  const audio = useRef(null);
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const song = current === null ? null : SONGS[current];
  const hasAudio = Boolean(song?.audioSrc);

  // "Open with music" on the gate starts the first song.
  useEffect(() => { if (startSignal > 0) setCurrent(0); }, [startSignal]);

  // Whenever the song changes, reset and start playback (we're always inside a user gesture's activation here).
  useEffect(() => {
    setTime(0); setDuration(0);
    const a = audio.current;
    if (!a) return;
    if (hasAudio) a.play().catch(() => setPlaying(false));
    else { a.pause(); setPlaying(false); }
  }, [current, hasAudio]);

  // Lock-screen / headset controls.
  useEffect(() => {
    if (!song || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: song.title, artist: song.artist || CONFIG.yourName, album: "Pyaar FM" });
    navigator.mediaSession.setActionHandler("nexttrack", () => setCurrent((c) => (c + 1) % SONGS.length));
    navigator.mediaSession.setActionHandler("previoustrack", () => setCurrent((c) => (c - 1 + SONGS.length) % SONGS.length));
  }, [song]);

  const toggle = () => { const a = audio.current; if (a.paused) a.play(); else a.pause(); };
  const step = (d) => setCurrent((c) => ((c ?? 0) + d + SONGS.length) % SONGS.length);

  return (
    <section className="soundtrack section-pad" id="soundtrack">
      <div className="music-deco deco-left" aria-hidden="true">♪</div><div className="music-deco deco-right" aria-hidden="true">♫</div>
      <div className="section-kicker">05 <span>—</span> PYAAR FM · JUST FOR YOU</div>
      <div className="music-heading"><p className="script">A little radio for my favorite person</p><h2>Now tuning in:<br /><em>our kind of love.</em></h2><p className="subcopy">Your birthday radio is on. Pick a song and let it play right here with us.</p></div>
      <div className={`record-deck${playing ? " is-playing" : ""}`} aria-hidden="true"><div className="record-player"><div className="record-label"><span>FOR<br />YOU</span><i>♡</i></div></div><div className="record-arm" /><div className="player-caption">PYAAR FM <span>♡</span> your love-song station</div></div>

      <audio ref={audio} src={hasAudio ? song.audioSrc : undefined} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => step(1)} />

      <div className="music-player" aria-label="Birthday music player">
        <div className="player-now"><span className="live-dot" /><span className="player-label">ON THE DECK</span><span id="now-playing" aria-live="polite">{song ? `${song.title}${song.artist ? ` · ${song.artist}` : ""}${playing ? " — playing" : ""}` : "Choose a song to load ♡"}</span></div>
        {!song && <div className="music-placeholder"><span className="equalizer" aria-hidden="true"><i /><i /><i /><i /><i /></span><span>Pick a song and it starts right here.</span></div>}
        {song && !hasAudio && <EmbedPlayer song={song} />}
        {song && hasAudio && (
          <div className="audio-ui">
            <div className="audio-buttons">
              <button type="button" className="ctl" aria-label="Previous song" onClick={() => step(-1)}>⏮</button>
              <button type="button" className="ctl ctl-main" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>{playing ? "❚❚" : "▶"}</button>
              <button type="button" className="ctl" aria-label="Next song" onClick={() => step(1)}>⏭</button>
            </div>
            <div className="seek">
              <span>{fmt(time)}</span>
              <input type="range" min="0" max={duration || 0} step="0.5" value={time} aria-label="Seek" style={{ "--p": `${duration ? (time / duration) * 100 : 0}%` }}
                onChange={(e) => { audio.current.currentTime = Number(e.target.value); setTime(Number(e.target.value)); }} />
              <span>{fmt(duration)}</span>
            </div>
          </div>
        )}
      </div>
      <div className="song-list">
        {SONGS.map((s, i) => (
          <button key={s.title} type="button" className={`song-card${current === i ? " is-playing" : ""}`} aria-pressed={current === i} aria-label={`Play ${s.title}${s.artist ? ` by ${s.artist}` : ""}`} onClick={() => setCurrent(i)}>
            <span className="play-icon" aria-hidden="true">♪</span><span className="song-meta"><span className="song-title">{s.title}</span><span className="song-artist">{s.artist}</span></span>
            <span className="song-reason">{s.note}</span><span className="song-arrow" aria-hidden="true">＋</span>
          </button>
        ))}
      </div>
      <p className="music-note">Songs play in order and move on by themselves ♡</p>
    </section>
  );
}
