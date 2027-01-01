import Image from "next/image";

type ResponsiveSectionBgProps = {
  src: string;
  opacityClassName?: string;
  desktopObjectClassName?: string;
};

/**
 * Renders a section background image that centers on tablet/desktop
 * and splits into top-left + bottom-right faded layers on mobile so
 * corner/edge decorative artwork remains visible on narrow screens.
 */
export default function ResponsiveSectionBg({
  src,
  opacityClassName = "opacity-100",
  desktopObjectClassName = "object-center",
}: ResponsiveSectionBgProps) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        unoptimized
        aria-hidden="true"
        className={`hidden sm:block pointer-events-none object-cover ${desktopObjectClassName} ${opacityClassName}`}
      />
      <div
        aria-hidden="true"
        className="sm:hidden pointer-events-none absolute inset-x-0 top-0 h-64 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]"
      >
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          className={`object-cover object-left-top ${opacityClassName}`}
        />
      </div>
      <div
        aria-hidden="true"
        className="sm:hidden pointer-events-none absolute inset-x-0 bottom-0 h-64 [mask-image:linear-gradient(to_top,black_60%,transparent_100%)]"
      >
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          className={`object-cover object-right-bottom ${opacityClassName}`}
        />
      </div>
    </>
  );
}
