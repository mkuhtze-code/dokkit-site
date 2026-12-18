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

type PhoneVariant = 'bezel' | 'edge' | 'float';
type PhoneCrop = 'top' | 'center' | 'bottom';

type PhoneProps = FrameProps & {
  variant?: PhoneVariant;
  crop?: PhoneCrop;
};

type WindowProps = FrameProps & {
  label?: string;
  variant?: 'window' | 'bare';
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
 *
 * - bezel: full metal frame with island and side keys.
 * - edge:  slim dark bezel, no keys, for smaller or secondary shots.
 * - float: the real screen as a rounded, floating card with no hardware.
 */
export function PhoneFrame({
  src,
  alt,
  width,
  height,
  sizes,
  className = '',
  priority = false,
  reveal,
  revealDelay,
  variant = 'bezel',
  crop = 'top',
}: PhoneProps) {
  const classes = ['dk-phone', `dk-phone--${variant}`, className].filter(Boolean).join(' ');
  return (
    <figure className={classes} {...revealAttrs(reveal, revealDelay)}>
      <div className="dk-phone__body">
        <div className={`dk-phone__screen dk-phone__screen--${crop}`}>
          <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
          {variant === 'bezel' ? <span className="dk-phone__island" aria-hidden="true" /> : null}
        </div>
      </div>
      {variant === 'bezel' ? (
        <>
          <span className="dk-phone__key dk-phone__key--one" aria-hidden="true" />
          <span className="dk-phone__key dk-phone__key--two" aria-hidden="true" />
          <span className="dk-phone__key dk-phone__key--power" aria-hidden="true" />
        </>
      ) : null}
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

/**
 * A classy desktop app window drawn in CSS: slim title bar with traffic dots
 * and a label. The body holds a real desktop screenshot from Dokkit.
 */
export function WindowFrame({
  src,
  alt,
  width,
  height,
  sizes,
  className = '',
  priority = false,
  reveal,
  revealDelay,
  label = 'Dokkit — Today',
  variant = 'window',
}: WindowProps) {
  return (
    <figure className={['dk-window', `dk-window--${variant}`, className].filter(Boolean).join(' ')} {...revealAttrs(reveal, revealDelay)}>
      {variant === 'window' ? (
        <div className="dk-window__bar" aria-hidden="true">
          <span className="dk-window__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="dk-window__label mono">{label}</span>
          <span className="dk-window__end" />
        </div>
      ) : null}
      <div className="dk-window__screen">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      </div>
    </figure>
  );
}
