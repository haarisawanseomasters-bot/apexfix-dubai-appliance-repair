import { useRef } from 'react';
import './TrackButton.css';

export default function TrackButton({
  as = 'a',
  href,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
  onClick,
  disabled,
  ...rest
}) {
  const btnRef = useRef(null);
  const flairRef = useRef(null);

  const updatePos = (e) => {
    if (!btnRef.current || !flairRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    flairRef.current.style.setProperty('--x', `${x}%`);
    flairRef.current.style.setProperty('--y', `${y}%`);
  };

  const Component = as;

  return (
    <Component
      ref={btnRef}
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type : undefined}
      disabled={as === 'button' ? disabled : undefined}
      className={`track-btn track-btn-${variant} ${className}`}
      onMouseEnter={updatePos}
      onMouseMove={updatePos}
      onMouseLeave={updatePos}
      onClick={onClick}
      {...rest}
    >
      <span ref={flairRef} className="track-btn-flair" aria-hidden="true" />
      <span className="track-btn-label">{children}</span>
    </Component>
  );
}
