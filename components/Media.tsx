/* Placeholder frames. Replace the <div> with next/image or <video src> when assets arrive. */
import Image from "next/image";
export const Arch = ({
  label = "Image",
  src,
  alt,
  className = "",
}: {
  label?: string;
  src?: string;
  alt?: string;
  className?: string;
}) => (
  <div className={`ph relative overflow-hidden rounded-arch ${className}`}>
    {src ? (
      <Image
        src={src}
        alt={alt || label}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    ) : (
      <div
        role="img"
        aria-label={`${label} placeholder`}
        className="grid h-full w-full place-items-center"
      >
        {label}
      </div>
    )}
  </div>
);
export const Frame = ({
  label = "Image",
  src,
  alt,
  className = "",
}: {
  label?: string;
  src?: string | null;
  alt?: string;
  className?: string;
}) => (
  <div className={`ph relative overflow-hidden rounded-3xl ${className}`}>
    {src ? (
      <Image
        src={src}
        alt={alt || label}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    ) : (
      <div
        role="img"
        aria-label={`${label} placeholder`}
        className="grid h-full w-full place-items-center"
      >
        {label}
      </div>
    )}
  </div>
);
