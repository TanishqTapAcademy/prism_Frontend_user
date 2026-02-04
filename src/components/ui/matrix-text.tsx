import { useEffect, useRef, useState } from 'react';
import { cn } from "@/lib/utils";

interface MatrixTextProps {
  text: string;
  className?: string;
  initialDelay?: number;
}

export const MatrixText = ({ 
  text, 
  className,
  initialDelay = 0 
}: MatrixTextProps) => {
  const [displayText, setDisplayText] = useState<Array<{ char: string; isMatrix: boolean; original: string }>>([]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Initialize text
    setDisplayText(
      text.split('').map(char => ({ 
        char, 
        isMatrix: false, 
        original: char 
      }))
    );
  }, [text]);

  useEffect(() => {
    if (hasAnimated.current) return;
    
    // Config
    const config = {
      letterAnimationDuration: 400,
      letterInterval: 50, // Slightly faster interval for smoother feel
    };

    const getRandomChar = () => Math.random() > 0.5 ? '1' : '0';

    const animate = async () => {
      hasAnimated.current = true;
      
      // Delay start
      await new Promise(resolve => setTimeout(resolve, initialDelay));

      const chars = text.split('');
      
      chars.forEach((_, index) => {
        setTimeout(() => {
          // Phase 1: Switch to Matrix Mode
          setDisplayText(prev => {
            const newText = [...prev];
            if (newText[index] && newText[index].original !== ' ') {
                newText[index] = {
                    ...newText[index],
                    char: getRandomChar(),
                    isMatrix: true
                };
            }
            return newText;
          });

          // Phase 2: Revert to Original
          setTimeout(() => {
            setDisplayText(prev => {
              const newText = [...prev];
              if (newText[index]) {
                  newText[index] = {
                      ...newText[index],
                      char: newText[index].original,
                      isMatrix: false
                  };
              }
              return newText;
            });
          }, config.letterAnimationDuration);

        }, index * config.letterInterval);
      });
    };

    animate();
  }, [text, initialDelay]);

  return (
    <span className={cn("inline-block", className)}>
      {displayText.map((item, i) => (
        <span
          key={i}
          className={cn(
            "transition-colors duration-100",
            item.isMatrix 
              ? "text-[#00ff41] drop-shadow-[0_0_8px_rgba(0,255,65,0.6)]" 
              : "text-inherit"
          )}
        >
          {item.char}
        </span>
      ))}
    </span>
  );
};
