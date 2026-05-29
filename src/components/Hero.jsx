import { ChevronDown, Sparkles, ArrowRight, Play, ArrowDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { codeExamples, floatingCards } from '../data/codeExample';
import { nightOwl } from 'react-syntax-highlighter/dist/esm/styles/hljs';

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    // 1. Initialize with a valid key from your data file
    const [activeTab, setActiveTab] = useState("Android");

    useEffect(() => {
        function handleMouseMove(e) {
            setMousePosition({ x: e.clientX, y: e.clientY });
        }
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const currentFloatingCard = floatingCards[activeTab];

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(103, 155, 238, 0.15), transparent 40%)`
                }}
            />

            <div className="max-w-7xl mx-auto text-center relative w-full">
                <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 text-center lg:text-left gap-6 sm:gap-12 items-center relative">

                    <div>
                        <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 bg-blue-500/10 border-border-blue-500/20 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span className="text-xs sm:text-sm text-blue-300">Product-Driven Engineering</span>
                        </div>
                        <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-100 leading-tight">
                            <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">Architecting</span> <br />
                            <span className="bg-gradient-to-b from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block mb-1 sm:mb-2">Clean & Scalable</span><br />
                            <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">Web Applications</span>
                        </h1>
                        <p className="text-md sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 animate-in slide-in-from-bottom duration-700 delay-200 leading-relaxed">
                            A showcase of my journey in full-stack development. This portfolio highlights complex systems, from robust backend architectures to dynamic frontend interfaces, built with a strict focus on real user value.
                        </p>
                        <a href="#projects">
                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 sm:mb-12 animate-in slide-in-from-bottom duration-700 delay-300">
                                <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-white/10 flex items-center justify-center space-x-2" >
                                    <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 duration-300 transition-colors">
                                        <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                                    </div>
                                </button>
                            </div>
                        </a>
                    </div>

                    <div className="relative order-2 w-full max-w-sm md:max-w-2xl lg:max-w-4xl mx-auto px-2">
                        <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-2xl border border-white/10">
                            <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 backdrop-blur-sm rounded-lg overflow-hidden h-[300px] md:h-[450px] lg:h-[550px] w-full border border-white/5 flex flex-col">
                                <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10">
                                    <div className="flex items-center sm:space-x-2">
                                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                                    </div>
                                    <span className="text-xs sm:text-sm text-gray-300">Projects</span>
                                    <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" />
                                </div>
                                <div className="p-3 sm:p-4 relative h-full">
                                    <div className="flex space-x-1 sm:space-x-2 mb-3 sm:mb-4 overflow-x-auto">
                                        {/* 2. Updated all buttons to reference the correct keys */}
                                        <button onClick={() => setActiveTab("Android")}
                                            className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${activeTab === "Android"
                                                ? "bg-blue-500/30 text-white border-blue-400/20"
                                                : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                                                } text-gray-300 transition-all duration-200 whitespace-nowrap`}
                                        >Android</button>

                                        <button onClick={() => setActiveTab("Data_Cleaning_in_Python")}
                                            className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${activeTab === "Data_Cleaning_in_Python"
                                                ? "bg-blue-500/30 text-white border-blue-400/20"
                                                : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                                                } text-gray-300 transition-all duration-200 whitespace-nowrap`}
                                        >Python</button>

                                        <button onClick={() => setActiveTab("Laravel")}
                                            className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${activeTab === "Laravel"
                                                ? "bg-blue-500/30 text-white border-blue-400/20"
                                                : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                                                } text-gray-300 transition-all duration-200 whitespace-nowrap`}
                                        >Laravel</button>
                                    </div>

                                    <div className="w-full flex-1 overflow-auto rounded-lg bg-slate-950/40 p-3 border border-white/5 text-left">
                                        <SyntaxHighlighter
                                            language="javascript"
                                            style={nightOwl}
                                            customStyle={{
                                                background: 'transparent',
                                                padding: '0',
                                                margin: '0',
                                                display: 'grid',
                                                lineHeight: "1.4",
                                                height: "100%",
                                            }}
                                        >
                                            {codeExamples[activeTab] || '// no code found'}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>
                            </div>

                            {/* 3. Safe rendering check to ensure card exists before accessing its properties */}
                            {currentFloatingCard && (
                                <div className={`hidden lg:block absolute bottom-4 right-4 transform translate-x-8 translate-y-8 w-72 ${currentFloatingCard.bgColor} backdrop-blur-xl rounded-lg p-4 border-white/20 shadow-2xl`}>
                                    <div className="flex items-center space-x-2 mb-2">
                                        <div className={`w-6 h-6 ${currentFloatingCard.iconColor} flex items-center justify-center text-sm font-bold`}>{currentFloatingCard.icon}</div>
                                        <span className={`text-sm font-medium ${currentFloatingCard.textColor}`}>{currentFloatingCard.title}</span>
                                    </div>
                                    <div className={`text-sm text-left ${currentFloatingCard.contentColor}`}>
                                        {currentFloatingCard.content}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}