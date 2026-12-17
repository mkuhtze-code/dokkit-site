import Image from 'next/image';

type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type FrameProps = Shot & {
  sizes: string;
  className?: string;
  priority?: boolean;
  reveal?: 'device' | 'card' | true;
  revealDelay?: number;
};

function revealAttrs(reveal: FrameProps['reveal'], revealDelay?: number) {
  return {
    'data-reveal': reveal ? (reveal === true ? 'device' : reveal) : undefined,
    'data-reveal-delay': reveal && revealDelay ? revealDelay : undefined,
  };
}

/**
 * A vector phone drawn in CSS: bezel, side keys and a screen cut-out.
 * The screen holds a real screenshot from the Dokkit app.
 */
export function PhoneFrame({ src, alt, width, height, sizes, className = '', priority = false, reveal, revealDelay }: FrameProps) {
  return (
    <figure className={['dk-phone', className].filter(Boolean).join(' ')} {...revealAttrs(reveal, revealDelay)}>
      <div className="dk-phone__body">
        <div className="dk-phone__screen">
          <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
          <span className="dk-phone__island" aria-hidden="true" />
        </div>
      </div>
      <span className="dk-phone__key dk-phone__key--one" aria-hidden="true" />
      <span className="dk-phone__key dk-phone__key--two" aria-hidden="true" />
      <span className="dk-phone__key dk-phone__key--power" aria-hidden="true" />
    </figure>
  );
}

/**
 * A vector laptop drawn in CSS: lid, camera dot, screen cut-out and a base
 * lip. The screen holds a real desktop screenshot from the Dokkit app.
 */
export function LaptopFrame({ src, alt, width, height, sizes, className = '', priority = false, reveal, revealDelay }: FrameProps) {
  return (
    <figure className={['dk-laptop', className].filter(Boolean).join(' ')} {...revealAttrs(reveal, revealDelay)}>
      <div className="dk-laptop__lid">
        <span className="dk-laptop__cam" aria-hidden="true" />
        <div className="dk-laptop__screen">
          <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
        </div>
      </div>
      <div className="dk-laptop__base" aria-hidden="true">
        <span className="dk-laptop__notch" />
      </div>
    </figure>
  );
}
