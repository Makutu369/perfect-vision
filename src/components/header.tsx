import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, COMPANY_INFO } from '../constants';

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => window.removeEventListener('scroll', handleScroll);
    }, [mobileMenuOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
                    : 'bg-white py-5'
                    }`}
            >
                <div className="container">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <a href="/" className="flex items-center gap-3 relative z-[110]">
                            <img
                                src="/logo.jpeg"
                                alt="Perfect Vision Eye Care Clinic"
                                className="w-14 md:w-16 h-auto"
                            />
                            <div className="hidden sm:block">
                                <span className="block text-zinc-900 font-bold text-sm leading-tight">Perfect Vision</span>
                                <span className="block text-zinc-500 text-xs">Eye Care Clinic</span>
                            </div>
                        </a>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {NAV_ITEMS.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="text-zinc-600 hover:text-brand font-medium text-sm transition-colors relative group"
                                >
                                    {item.label}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand group-hover:w-full transition-all duration-300"></span>
                                </a>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-4 relative z-[110]">
                            <a
                                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                                className="hidden md:flex items-center gap-2 text-zinc-600 hover:text-brand transition-colors"
                            >
                                <Phone size={18} />
                                <span className="font-medium text-sm">{COMPANY_INFO.phone}</span>
                            </a>

                            <a
                                href="#appointment"
                                className="hidden md:flex btn-primary py-2.5 px-5"
                            >
                                Book Now
                            </a>

                            {/* Hamburger */}
                            <button
                                className="lg:hidden w-11 h-11 flex items-center justify-center border border-zinc-200 rounded-full text-zinc-700 hover:bg-zinc-50 transition-colors"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Toggle Menu"
                            >
                                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[90] lg:hidden transition-all duration-300 ${mobileMenuOpen
                    ? 'opacity-100 pointer-events-auto'
                    : 'opacity-0 pointer-events-none'
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-zinc-900/20 backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />

                {/* Menu Content */}
                <div
                    className={`absolute inset-x-0 top-0 bg-white pt-24 pb-12 px-6 shadow-2xl transition-transform duration-300 ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
                        }`}
                >
                    <nav className="flex flex-col gap-1">
                        {NAV_ITEMS.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="py-4 px-4 text-lg font-medium text-zinc-700 hover:text-brand hover:bg-brand-light transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="mt-8 pt-6 border-t border-zinc-100">
                        <a
                            href="#appointment"
                            className="btn-primary w-full justify-center py-4"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Book Appointment
                        </a>
                        <a
                            href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                            className="mt-4 flex items-center justify-center gap-2 py-3 text-zinc-600"
                        >
                            <Phone size={18} />
                            <span className="font-medium">{COMPANY_INFO.phone}</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Spacer to prevent content jump due to fixed header */}
            <div className="h-[80px] md:h-[88px]"></div>
        </>
    );
};

export default Header;