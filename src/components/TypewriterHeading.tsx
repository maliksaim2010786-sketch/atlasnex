import React, { useState, useEffect } from 'react';

interface TypewriterHeadingProps {
  text: string;
  gradientText?: string;
  speedMs?: number;
  className?: string;
}

export const TypewriterHeading: React.FC<TypewriterHeadingProps> = ({
  text,
  gradientText = '',
  speedMs = 60,
  className = ''
}) => {
  const fullString = gradientText ? `${text} ${gradientText}` : text;
  const [displayedLength, setDisplayedLength] = useState(0);

  useEffect(() => {
    setDisplayedLength(0);
    const interval = setInterval(() => {
      setDisplayedLength((prev) => {
        if (prev < fullString.length) {
          return prev + 1;
        } else {
          clearInterval(interval);
          return prev;
        }
      });
    }, speedMs);

    return () => clearInterval(interval);
  }, [fullString, speedMs]);

  const currentText = fullString.slice(0, displayedLength);

  // Determine split point between standard text and gradient text
  const splitIndex = text.length;

  const normalPart = currentText.slice(0, Math.min(displayedLength, splitIndex));
  const gradientPart = displayedLength > splitIndex ? currentText.slice(splitIndex) : '';

  return (
    <h1 className={className}>
      <span>{normalPart}</span>
      {gradientPart && (
        <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent transition-all">
          {gradientPart}
        </span>
      )}
      <span className="inline-block w-1 h-8 sm:h-10 md:h-12 ml-1 bg-purple-400 animate-pulse align-middle rounded" />
    </h1>
  );
};
