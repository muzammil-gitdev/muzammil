import Image from "next/image";

// The crop is wider than the frame (4:3 photo in 4:5), so request extra pixels.
const sizes = "(min-width: 1024px) 70vw, 170vw";

/**
 * Chrome-static treatment: cold black and white, halftone print, a travelling
 * scan beam, and an RGB slice burst on hover or from the random micro-glitch.
 */
export default function PortraitImage({ src, alt, position }) {
  const style = { objectPosition: position };
  return (
    <div data-glitch className="portrait absolute inset-0 overflow-hidden">
      <Image src={src} alt={alt} fill sizes={sizes} style={style} className="object-cover brightness-105 contrast-110 grayscale" />
      {["cyan", "magenta"].map((tone) => (
        <Image key={tone} src={src} alt="" fill sizes={sizes} style={style} className={`portrait-${tone} object-cover opacity-0 mix-blend-screen`} />
      ))}
      <div aria-hidden="true" className="portrait-dots absolute inset-0" />
      <div aria-hidden="true" className="scanlines absolute inset-0" />
      {/* darkens the bright sky and edges so the photo sits in the page */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_45%,transparent_30%,rgb(5_5_5/0.8)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-void/50 via-transparent to-void/70" />
      <div aria-hidden="true" className="absolute inset-0 hidden fx:block fx:animate-scan">
        <div className="absolute inset-x-0 bottom-0 h-24 border-b border-bone/50 bg-gradient-to-b from-transparent to-bone/15" />
      </div>
    </div>
  );
}
