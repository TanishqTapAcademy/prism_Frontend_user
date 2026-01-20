import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavBody,
  NavItems,
  Navbar,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import ClaudeChatInput, {
  type PastedSnippet,
  type UploadedFile,
} from "@/components/ui/claude-style-chat-input";
import { useState } from "react";
import logoLight from "@/assets/logo_light.svg";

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

      {/* Chat section */}
      <div className="min-h-[calc(100vh-80px)] w-full bg-transparent flex flex-col items-center justify-center p-4 pt-24">
        {/* Greeting Section */}
        <div className="w-full max-w-3xl mb-8 sm:mb-12 text-center animate-fade-in">
          <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <img
              src={logoLight}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-light text-white mb-3 tracking-tight">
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

        <ClaudeChatInput onSendMessage={handleSendMessage} />

        <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-2xl mx-auto px-4">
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
    </>
  );
};

export default StepHome;
