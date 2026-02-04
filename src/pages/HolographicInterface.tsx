import { useState } from "react";
import { HolographicPlatform } from "../components/HolographicPlatform";

// --- Main Application ---
export function HolographicInterface() {
    const [selectedIndex, setSelectedIndex] = useState(1); // Default to center item

    return (
        <div className="min-h-screen w-full flex items-center justify-center antialiased selection:bg-cyan-500/30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#020408] to-[#020408] overflow-hidden text-white font-sans">
            <div className="w-full h-full flex flex-col items-center justify-center relative">
                
                <main className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-screen z-10">

                    {/* Background ambient noise/stars could go here in CSS */}

                    {/* Header Section */}
                    <header className="mb-20 text-center space-y-4 relative z-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/5 mb-6 backdrop-blur-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
                            <span className="text-[10px] text-zinc-400 font-medium tracking-[0.2em] uppercase">System Operational</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-light text-white tracking-tight">
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Nexus</span> Grid
                        </h1>
                        <p className="text-sm text-zinc-500 max-w-lg mx-auto leading-relaxed font-light">
                            Interact with the parameterized modules below to initialize holographic projection streams.
                        </p>
                    </header>

                    {/* Holographic Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-end justify-items-center perspective-1000">

                        {/* 1. Analytics Module */}
                        <div className="md:mb-12">
                            <HolographicPlatform
                                selected={selectedIndex === 0}
                                onClick={() => setSelectedIndex(0)}
                                iconName="solar:chart-square-linear"
                                label="Analytics"
                                selectionColor="#3b82f6" // Blue-500
                                size={280}
                            />
                        </div>

                        {/* 2. Core Security (Center, Larger) */}
                        <div className="z-10 -mb-8 md:mb-0">
                             <HolographicPlatform
                                selected={selectedIndex === 1}
                                onClick={() => setSelectedIndex(1)}
                                iconName="solar:shield-warning-linear"
                                label="Core Security"
                                selectionColor="#22d3ee" // Cyan-400 (Reference look)
                                size={380}
                            />
                        </div>

                        {/* 3. Network Module */}
                        <div className="md:mb-12">
                            <HolographicPlatform
                                selected={selectedIndex === 2}
                                onClick={() => setSelectedIndex(2)}
                                iconName="solar:globus-linear"
                                label="Network"
                                selectionColor="#a855f7" // Purple-500
                                size={280}
                            />
                        </div>

                    </div>

                    {/* Footer Status */}
                    <div className="mt-24 flex gap-8 text-[10px] uppercase tracking-widest text-zinc-700">
                        <span>Latency: 12ms</span>
                        <span>Encryption: AES-256</span>
                        <span>Region: US-East</span>
                    </div>

                </main>
            </div>
        </div>
    );
}
