"use client";
export default function VideoPlayer({ src, poster }) {
  return (
    <video className="w-full rounded bg-black" controls playsInline poster={poster || undefined}>
      <source src={src} type="video/mp4" />
      Tu navegador no soporta video.
    </video>
  );
}
