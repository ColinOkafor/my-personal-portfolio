import { useState, useEffect, useRef } from 'react';

export default function Remarks() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Update state based on whether the element is in the viewport
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.2, // Triggers when 20% of the element is visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        // Cleanup function for when the component unmounts
        return () => {
            if (sectionRef.current) observer.disconnect();
        };
    }, []);

    return (
        <section
            id="remarks"
            ref={sectionRef}
            // The transition classes remain the same, tied to the isVisible state
            className={`py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
                }`}
        >
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 sm:gap-12 lg:gap-16" >

                    <div className="lg:w-1/2 w-full text-center lg:text-left">
                        <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                            Behind the Code
                        </h2>
                        <p className="text-gray-400 text-base text-xl sm:text-lg max-w-2xl mx-auto lg:mx-0">
                            I am an aspiring web developer driven by the grit and zeal it takes to break into the tech industry. I approach engineering with a product-first mindset—always focusing on the "why" behind a feature, not just the "what" of the code. I brought this exact focus to a past team project where we developed a Streamlit chatbot for a client, ensuring our technical execution directly solved a real-world problem. Every single day, I am putting in the deliberate, focused work to refine my craft and earn my place in this field.
                        </p>
                    </div>

                    <div className="lg:w-1/2 w-full flex justify-center lg:justify-end">
                        <div className="relative">
                            <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full"></div>
                            <img
                                src="/logo.jpg"
                                alt="My Profile"
                                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[28rem] lg:h-[28rem] object-cover rounded-2xl border border-white/10 shadow-2xl"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}