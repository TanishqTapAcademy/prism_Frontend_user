import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  Navbar,
  NavbarLogo,
  NavbarProfile,
} from "@/components/ui/resizable-navbar";
import ClaudeChatInput, {
  type PastedSnippet,
  type UploadedFile,
} from "@/components/ui/claude-style-chat-input";
import CosmicStreakCard from "@/components/ui/cosmic-streak-card";
import CosmicLeaderboard from "@/components/ui/cosmic-leaderboard";
import { useState } from "react";
import logoLight from "@/assets/logo_light.svg";
import { Sparkles } from "@/components/sparkles";

const StepHome = () => {
  const navItems = [
    { name: "Courses", link: "/modules" },
    { name: "Assignment", link: "/assignment" },
    { name: "Contact", link: "/contact" },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSendMessage = (data: {
    message: string;
    files: UploadedFile[];
    pastedContent: PastedSnippet[];
    model: string;
    isThinkingEnabled: boolean;
  }) => {
    console.log("Sending message:", data.message);
    console.log("Files:", data.files);
    console.log("Pasted:", data.pastedContent);
    console.log("Model:", data.model, "Thinking:", data.isThinkingEnabled);
  };

  const currentHour = new Date().getHours();
  let greeting = "Good morning";
  if (currentHour >= 12 && currentHour < 18) {
    greeting = "Good afternoon";
  } else if (currentHour >= 18) {
    greeting = "Good evening";
  }

  const userName = "Saify";

  return (
    <>
      <div className="relative w-full">
        <Navbar>
          {/* Desktop Navigation */}
          <NavBody>
            <NavbarLogo />
            <NavItems items={navItems} />
            <NavbarProfile userName={userName} />
          </NavBody>

          {/* Mobile Navigation */}
          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo />
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </MobileNavHeader>

            <MobileNavMenu
              isOpen={isMobileMenuOpen}
              onClose={() => setIsMobileMenuOpen(false)}
            >
              {navItems.map((item, idx) => (
                <a
                  key={`mobile-link-${idx}`}
                  href={item.link}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="relative text-white/80 hover:text-white"
                >
                  <span className="block">{item.name}</span>
                </a>
              ))}
            </MobileNavMenu>
          </MobileNav>
        </Navbar>
      </div>

      {/* Main Two-Column Layout */}
      <div className="min-h-[calc(100vh-80px)] w-full bg-transparent flex items-start justify-center p-4 pt-24">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Left Column - Streak & Leaderboard */}
          <div className="w-full lg:w-[380px] flex-shrink-0 flex flex-col gap-4 order-2 lg:order-1 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <CosmicStreakCard 
              currentStreak={7}
              nextMilestone={10}
              userName={userName}
            />
            <CosmicLeaderboard />
          </div>

          {/* Right Column - Chat & Greeting */}
          <div className="flex-1 flex flex-col items-center justify-start order-1 lg:order-2">
            {/* Greeting Section */}
            <div className="w-full max-w-2xl mb-6 sm:mb-8 text-center animate-fade-in">
              <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <img
                  src={logoLight}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-white mb-2 tracking-tight">
                {greeting},{" "}
                <span className="relative inline-block pb-2">
                  {userName}
                  <svg
                    className="absolute w-[140%] h-[20px] -bottom-1 -left-[5%] text-[#D97757]"
                    viewBox="0 0 140 24"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 16 Q 70 24, 134 14"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>
            </div>

            <div className="w-full max-w-2xl">
              <ClaudeChatInput onSendMessage={handleSendMessage} />
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-2xl px-4">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                Write
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2.5 6 2.5 6 2.5s6 0 6-2.5v-5" />
                </svg>
                Learn
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                </svg>
                Code
              </button>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 text-sm text-white/80 bg-white/10 border border-white/20 rounded-full hover:bg-white/20 hover:text-white hover:border-white/30 transition-colors duration-150">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                Life stuff
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Particle effect at the bottom */}
      <div className="fixed -bottom-37 left-0 w-full right-0 h-80 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 mask-[radial-gradient(50%_50%,white,transparent)] before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_bottom_center,#D97757,transparent_90%)] before:opacity-40 after:absolute after:-left-1/2 after:top-1/2 after:aspect-[1/0.7] after:w-[200%] after:rounded-[10%] after:border-t after:border-[#D97757]/30 after:bg-transparent">
          <Sparkles
            density={1300}
            speed={1.2}
            size={1.2}
            direction="top"
            opacitySpeed={2}
            color="#D97757"
            className="absolute inset-x-0 bottom-0 h-full w-full"
          />
        </div>
      </div>
    </>
  );
};

export default StepHome;
