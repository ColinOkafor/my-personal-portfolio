import { useState, useEffect, useRef } from 'react';

// I updated the descriptions here to highlight architecture, purpose, and scale
const features = [
    {
        title: "Cafe website",
        description: "A fully responsive, custom web platform designed to streamline digital presence and customer engagement for small business owners.",
        videoSrc: "/Cafe-website.mp4",
        imagePosition: "left"
    },
    {
        title: "The Spartan Shift Logger",
        description: "A native Android application utilizing an SQLite database to help users track multi-job wages and manage complex hourly income streams.",
        videoSrc: "/android.mp4",
        imagePosition: "right"
    },
    {
        title: "Laravel Crypto Newsletter",
        description: "A robust Laravel web application that delivers automated, personalized email newsletters based on real-time cryptocurrency ticker selections.",
        videoSrc: "/Laravel_Crypto_Newsletter.mp4",
        imagePosition: "left"
    },
    {
        title: "Streamlit Chatbot",
        description: "Collaborated with a development team to engineer a custom Python/Streamlit chatbot, leveraging targeted training data to deliver client-specific AI solutions.",
        videoSrc: "/Streamlit_chatbot.mp4",
        imagePosition: "right"
    }
];

export default function Features() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => {
            if (sectionRef.current) observer.disconnect();
        }
    }, []);

    return (
        <section
            id="projects"
            ref={sectionRef}
            className={`py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative transition-all duration-500 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                }`}
        >
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 lg:mb-20">
                    <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                        <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">Product-Driven </span>
                        <br />
                        <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">Applications</span>
                    </h2>
                </div>
                <div className="space-y-16 sm:space-y-20 lg:space-y-32 ">
                    {features.map((feature, key) => (
                        <div
                            key={key}
                            className={`flex flex-col items-center gap-8 sm:gap-12 ${feature.imagePosition === "right" ? "lg:flex-row-reverse" : "lg:flex-row"
                                }`}
                        >
                            {/* Media Section */}
                            <div className="lg:w-[75%] w-full shrink-0">
                                <div>
                                    <div className="bg-gray-950 rounded-lg p-3 sm:p-4 text-xs sm:text-xm">
                                        <div className="flex items-center mb-4 font-mono">
                                            <div className="flex items-center space-x-1 sm:space-x-1">
                                                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                                                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                                                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                                            </div>
                                            <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:text-sm">
                                                {feature.title}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                borderRadius: '8px',
                                                background: 'transparent',
                                                margin: '0',
                                                border: "1px solid #3c3c3c",
                                                overflow: "hidden",
                                                width: "100%" // Changed wdith typo to width: 100% so it stays responsive
                                            }}
                                        >
                                            <video
                                                src={feature.videoSrc}
                                                autoPlay
                                                loop
                                                muted
                                                playsInline
                                                className="w-full h-auto object-cover"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Text Section */}
                            <div className="flex-1 w-full">
                                <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                                    <h3 className="text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 text-white">{feature.title}</h3>
                                    <p className="text-gray-300 text-base text-xl sm:text-lg leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}