import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  caption,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#242421] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={imgClassName}
        />
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#242421] via-[#1c2822] to-[#2c191a] text-[#F4F0E7]">
          <Landmark className="w-8 h-8 text-[#F4F0E7]/60 mb-3" />
          <span className="text-xs uppercase tracking-widest text-[#F4F0E7]/75 max-w-xs">
            {alt}
          </span>
        </div>
      )}
      {caption && (
        <figcaption className="mt-2 text-xs text-[#242421]/65 font-medium tracking-wide">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
