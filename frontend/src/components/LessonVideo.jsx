import { ExternalLink, Play } from "lucide-react";

export default function LessonVideo({ lesson }) {
  const url = lesson.video_url;
  let parsed;
  try {
    parsed = url ? new URL(url) : null;
  } catch {
    parsed = null;
  }
  if (parsed && !["https:", "http:"].includes(parsed.protocol)) parsed = null;
  const youtubeId =
    parsed?.hostname === "youtu.be"
      ? parsed.pathname.slice(1)
      : ["www.youtube.com", "youtube.com"].includes(parsed?.hostname)
        ? parsed.searchParams.get("v")
        : null;
  if (youtubeId && /^[a-zA-Z0-9_-]{11}$/.test(youtubeId))
    return (
      <div className="mb-8 aspect-video overflow-hidden rounded-xl bg-slate-950">
        <iframe
          title={lesson.titulo}
          className="h-full w-full"
          src={"https://www.youtube-nocookie.com/embed/" + youtubeId}
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  if (parsed && /\.(mp4|webm)$/i.test(parsed.pathname))
    return (
      <video
        className="mb-8 aspect-video w-full rounded-xl bg-slate-950"
        controls
        preload="metadata"
        src={parsed.href}
      >
        <track kind="captions" />
      </video>
    );
  if (!parsed) return null;
  return <a className="lesson-video-link" href={parsed.href} target="_blank" rel="noopener noreferrer"><span className="lesson-video-icon"><Play size={22}/></span><span><strong>Video de la lección</strong><small>Abrir en una nueva pestaña</small></span><ExternalLink size={18}/></a>;
}
