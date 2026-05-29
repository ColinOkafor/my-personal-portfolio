import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-14 sm:h-16 md:h-20 relative">

                    {/* Logo Area (Left) */}
                    <div className="flex items-center space-x-1 group cursor-pointer">
                        <span className="text-lg sm:text-xl md:text-2xl font-medium">
                            <span className="text-white">My</span>
                            <span className="text-violet-400">Portfolio</span>
                        </span>
                    </div>



                    {/* Desktop Nav Links (Right) */}
                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8 ml-auto">
                        <a href="#projects" className="text-gray-300 hover:text-white text-sm lg:text-base">Projects</a>
                        <a href="#remarks" className="text-gray-300 hover:text-white text-sm lg:text-base">Remarks</a>
                    </div>

                    {/* Mobile Hamburger Button (Right) */}
                    <button
                        className="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none ml-auto"
                        onClick={() => setMobileMenuIsOpen((prev) => !prev)}
                    >
                        {mobileMenuIsOpen ? (
                            <X className="w-5 h-5 sm:w-6 sm:h-6" />
                        ) : (
                            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu Container */}
            {mobileMenuIsOpen && (
                <div className="md:hidden bg-slate-950/90 backdrop-blur-md px-4 pt-2 pb-4 space-y-3 border-t border-slate-800">
                    <a href="#projects" onClick={() => setMobileMenuIsOpen(false)} className="block text-gray-300 hover:text-white text-base py-2">Projects</a>
                    <a href="#remarks" onClick={() => setMobileMenuIsOpen(false)} className="block text-gray-300 hover:text-white text-base py-2">Remarks</a>
                </div>
            )}
        </nav>
    );
}