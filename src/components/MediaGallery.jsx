import { useState } from "react";
import { Play } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";

const VIDEO_RE = /\.(mp4|webm|mov|ogg|m4v)(\?.*)?$/i;

const isVideo = (m) => m.type === "video" || (!m.type && VIDEO_RE.test(m.src));

function Thumb({ m, active, onClick, i }) {
  const { ui } = useLang();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ui.gallery.view(isVideo(m) ? ui.gallery.video : ui.gallery.image, i + 1)}
      aria-pressed={active}
      className={`relative shrink-0 w-20 h-14 rounded overflow-hidden border bg-raised transition ${active ? "border-accent" : "border-line opacity-70 hover:opacity-100"}`}
    >
      {isVideo(m) ? (
        m.poster ? <img src={m.poster} alt="" className="w-full h-full object-cover" /> : <span className="w-full h-full bg-black" />
      ) : (
        <img src={m.src} alt="" loading="lazy" className="w-full h-full object-cover" />
      )}
      {isVideo(m) && (
        <span className="absolute inset-0 flex items-center justify-center text-white bg-black/30"><Play size={16} fill="currentColor" /></span>
      )}
    </button>
  );
}

// Muestra imágenes y vídeos del proyecto con un visor principal y miniaturas.
export default function MediaGallery({ media, name }) {
  const { ui } = useLang();
  const [idx, setIdx] = useState(0);
  const [broken, setBroken] = useState({});
  const current = media[idx];

  return (
    <div className="flex flex-col gap-3 min-w-0">
      <div className="rounded-md overflow-hidden border border-line bg-raised aspect-[16/10] flex items-center justify-center">
        {broken[idx] ? (
          <p className="text-sm text-muted px-6 text-center">{ui.gallery.loadError} {current.src}</p>
        ) : isVideo(current) ? (
          <video
            key={current.src}
            controls
            playsInline
            preload="metadata"
            poster={current.poster}
            aria-label={current.alt || ui.gallery.videoOf(name)}
            onError={() => setBroken((b) => ({ ...b, [idx]: true }))}
            className="w-full h-full object-contain bg-black"
          >
            <source src={current.src} />
          </video>
        ) : (
          <img
            key={current.src}
            src={current.src}
            alt={current.alt || ui.gallery.shotOf(name)}
            loading="lazy"
            onError={() => setBroken((b) => ({ ...b, [idx]: true }))}
            className="w-full h-full object-contain"
          />
        )}
      </div>

      {media.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {media.map((m, i) => (
            <Thumb key={m.src} m={m} i={i} active={i === idx} onClick={() => setIdx(i)} />
          ))}
        </div>
      )}
    </div>
  );
}
