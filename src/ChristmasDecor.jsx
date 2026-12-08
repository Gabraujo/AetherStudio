import './christmas.css';

const lights = Array.from({ length: 24 }, (_, index) => index);

export default function ChristmasDecor() {
  return <>
    <div className="christmas-lights" aria-hidden="true">
      {lights.map((light) => <span
        className="christmas-light"
        key={light}
        style={{ left: `${(light / (lights.length - 1)) * 100}%`, top: `${10 + Math.sin((light / (lights.length - 1)) * Math.PI) * 12}px` }}
      />)}
    </div>
    <div className="christmas-snow" aria-hidden="true" />
  </>;
}
