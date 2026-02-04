import { LiquidChrome } from './LiquidChrome';

interface LiquidChromeBackgroundProps {
  children: React.ReactNode;
}

export const LiquidChromeBackground: React.FC<LiquidChromeBackgroundProps> = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      {/* Fixed LiquidChrome background */}
      <div className="fixed inset-0 w-full h-full z-0">
        <LiquidChrome
          baseColor={[0.188, 0.188, 0.18]} // #30302E converted to normalized RGB
          speed={0.05}
          amplitude={0.3}
          intensity={2}
          interactive={false}
        />
      </div>

      {/* Glass / metal finish overlay (keeps UI readable without dulling the animation) */}
      <div className="fixed inset-0 w-full h-full prism-glass-overlay pointer-events-none">
        <div className="absolute inset-0 prism-glass-tint" />
        <div className="absolute inset-0 prism-glass-specular" />
        <div className="absolute inset-0 prism-glass-grain" />
        <div className="absolute inset-0 prism-glass-sheen" />
      </div>

      {/* Content layer */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default LiquidChromeBackground;
