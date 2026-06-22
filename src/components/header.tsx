import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, Clock } from 'lucide-react';
import { NAV_ITEMS, COMPANY_INFO } from '../constants';
import gsap from 'gsap';

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const topBarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY > 20;
            setIsScrolled(scrolled);

            if (topBarRef.current) {
                gsap.to(topBarRef.current, {
                    height: scrolled ? 0 : 32,
                    duration: 0.3,
                    ease: 'power2.inOut',
                });
            }

            if (headerRef.current) {
                gsap.to(headerRef.current, {
                    boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.08)' : '0 0px 0px rgba(0,0,0,0)',
                    duration: 0.3,
                });
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, [mobileMenuOpen]);

    // Animate mobile menu
    useEffect(() => {
        if (mobileMenuOpen) {
            const menuItems = document.querySelectorAll('#mobile-menu nav a');
            gsap.fromTo(menuItems,
                { opacity: 0, x: -20 },
                { opacity: 1, x: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out', delay: 0.1 }
            );
        }
    }, [mobileMenuOpen]);

    return (
        <>
            {/* Top Bar */}
            <div
                ref={topBarRef}
                className="bg-brand-dark text-white hidden md:block overflow-hidden h-8"
            >
                <div className="container flex items-center justify-between h-8">
                    <div className="flex items-center gap-6 text-[11px]">
                        <div className="flex items-center gap-1.5">
                            <Clock size={11} className="text-white/50" />
                            <span className="font-medium">{COMPANY_INFO.hours.weekdays} | {COMPANY_INFO.hours.weekends}</span>
                        </div>
                        <span className="text-white/20">|</span>
                        <span className="font-medium">{COMPANY_INFO.address.split(',').slice(0, 2).join(',')}</span>
                    </div>
                    <span className="text-[11px] text-white/40">HeFRA Licensed &bull; DVLA Approved</span>
                </div>
            </div>

            {/* Main Header */}
            <header
                ref={headerRef}
                className={`fixed left-0 w-full z-[100] bg-white transition-all duration-300 ${
                    isScrolled ? 'py-2.5 top-0' : 'py-2.5 top-8'
                }`}
            >
                <div className="container">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <a href="/" className="flex items-center gap-2 shrink-0">
                            <img
                                src="/logo.jpeg"
                                alt="Perfect Vision Eye Care Clinic"
                                className="w-9 h-auto"
                            />
                            <div>
                                <span className="block text-text-main font-bold text-[13px] leading-tight">Perfect Vision</span>
                                <span className="block text-text-muted text-[10px]">Eye Care Clinic</span>
                            </div>
                        </a>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center ml-8">
                            {NAV_ITEMS.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="relative text-text-secondary hover:text-brand font-medium text-sm px-3 py-2 transition-colors duration-200 group"
                                >
                                    {item.label}
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand rounded-full transition-all duration-300 group-hover:w-4/5"></span>
                                </a>
                            ))}
                        </nav>

                        {/* Right Side */}
                        <div className="hidden lg:flex items-center gap-4 ml-auto">
                            <a
                                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                                className="flex items-center gap-2 text-text-secondary hover:text-brand transition-colors duration-200"
                            >
                                <div className="w-8 h-8 bg-brand-light text-brand rounded-full flex items-center justify-center">
                                    <Phone size={14} />
                                </div>
                                <span className="font-semibold text-sm">{COMPANY_INFO.phone}</span>
                            </a>

                            <a
                                href="#appointment"
                                className="magnetic bg-brand text-white py-2 px-5 text-sm font-semibold rounded-full hover:bg-brand-dark transition-colors duration-200"
                            >
                                Book Appointment
                            </a>
                        </div>

                        {/* Mobile Hamburger */}
                        <button
                            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full border border-slate-200 text-text-secondary"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                className={`fixed inset-0 z-[90] lg:hidden transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            >
                <div
                    className="absolute inset-0 bg-black/20"
                    onClick={() => setMobileMenuOpen(false)}
                />

                <div
                    className={`absolute inset-x-0 top-0 bg-white pt-20 pb-8 px-6 transition-transform duration-300 ease-out ${
                        mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
                    }`}
                >
                    <nav className="flex flex-col">
                        {NAV_ITEMS.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="py-3 px-4 text-base font-medium text-text-secondary hover:text-brand hover:bg-brand-light rounded-full transition-all duration-200"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="mt-5 pt-5 border-t border-slate-100">
                        <a
                            href="#appointment"
                            className="bg-brand text-white w-full justify-center py-3 font-semibold rounded-full inline-flex items-center text-sm hover:bg-brand-dark transition-colors duration-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Book Appointment
                        </a>
                        <a
                            href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                            className="mt-3 flex items-center justify-center gap-2 py-2 text-text-secondary hover:text-brand transition-colors text-sm"
                        >
                            <Phone size={16} />
                            <span className="font-semibold">{COMPANY_INFO.phone}</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="h-[92px] md:h-[92px]"></div>
        </>
    );
};

export default Header;
