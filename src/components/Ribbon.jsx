const ITEMS = [["YOU + ME", "✦"], ["MY FAVORITE PLOT TWIST", "♡"], ["STILL GET BUTTERFLIES", "✦"]];

export default function Ribbon() {
  const items = [...ITEMS, ...ITEMS];
  return (
    <div className="love-ribbon" aria-label="A little love note">
      <div className="ribbon-track" aria-hidden="true">
        {items.map(([text, mark], i) => <span key={i} style={{ display: "contents" }}><span>{text}</span><b>{i % 2 === 0 ? mark : mark === "✦" ? "♡" : "✦"}</b></span>)}
      </div>
    </div>
  );
}
