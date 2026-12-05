import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Building2, Cpu, Factory, Leaf } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  diagramType?: 'robotics' | 'iiot' | 'digital-twin' | 'sustainable';
  fallbackTitle?: string;
  reveal?: boolean;
}

export function TechnicalDiagramVisual({
  type = 'robotics',
  title,
}: {
  type?: 'robotics' | 'iiot' | 'digital-twin' | 'sustainable';
  title?: string;
}) {
  const patternId = useId();
  const iconMap = {
    robotics: <Cpu className="w-8 h-8 text-[#1746A2] dark:text-[#55A8F5]" />,
    iiot: <Factory className="w-8 h-8 text-[#1746A2] dark:text-[#55A8F5]" />,
    'digital-twin': <Building2 className="w-8 h-8 text-[#1746A2] dark:text-[#55A8F5]" />,
    sustainable: <Leaf className="w-8 h-8 text-[#1746A2] dark:text-[#55A8F5]" />,
  };

  return (
    <div className="relative w-full h-full min-h-[220px] bg-gradient-to-br from-[#F3F7FD] via-white to-[#EBF3FE] dark:from-[#101C33] dark:via-[#13223D] dark:to-[#0B1426] flex flex-col items-center justify-center p-6 overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full text-[#1746A2]/[0.08] dark:text-[#55A8F5]/[0.12]"
        viewBox="0 0 400 260"
        fill="none"
      >
        <defs>
          <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="400" height="260" fill={`url(#${patternId})`} />
        <circle cx="200" cy="130" r="78" stroke="#1746A2" strokeOpacity="0.18" strokeWidth="1.25" strokeDasharray="4 5" />
        <circle cx="200" cy="130" r="108" stroke="#55A8F5" strokeOpacity="0.24" strokeWidth="1" />
        <path d="M40 130 H360 M200 20 V240" stroke="#1746A2" strokeOpacity="0.12" strokeWidth="1" />
      </svg>
      <div className="relative z-10 w-16 h-16 rounded-xl bg-white dark:bg-[#0B1426] shadow-sm border border-[#1746A2]/15 dark:border-slate-700 flex items-center justify-center mb-3">
        {iconMap[type]}
      </div>
      {title && (
        <p className="relative z-10 text-xs font-medium text-[#102A56] dark:text-slate-200 text-center max-w-xs leading-relaxed">
          {title}
        </p>
      )}
    </div>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  diagramType,
  fallbackTitle,
  reveal = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div className={className}>
        <TechnicalDiagramVisual type={diagramType ?? 'robotics'} title={fallbackTitle ?? alt} />
      </div>
    );
  }

  if (reveal && !shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(6% 0% 6% 0%)' }}
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className={`overflow-hidden bg-[#F3F7FD] dark:bg-[#101C33] ${className}`}
      >
        <motion.img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          initial={{ scale: 1.07 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className={imgClassName}
        />
      </motion.div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F3F7FD] dark:bg-[#101C33] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={imgClassName}
      />
    </div>
  );
}
