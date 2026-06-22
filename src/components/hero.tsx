import React, { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, Shield, Award, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const badgeRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 0.2 });

            // Background parallax
            if (bgRef.current) {
                gsap.to(bgRef.current.querySelector('img'), {
                    yPercent: 20,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }

            // Badge reveal
            if (badgeRef.current) {
                gsap.set(badgeRef.current, { opacity: 0, y: 15, scale: 0.95 });
                tl.to(badgeRef.current, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.3,
                    ease: 'power3.out',
                });
            }

            // Heading text reveal with clip-path
            if (headingRef.current) {
                const lines = headingRef.current.querySelectorAll('[data-hero-line]');
                gsap.set(lines, {
                    opacity: 0,
                    y: 40,
                    clipPath: 'inset(100% 0 0 0)',
                });
                tl.to(lines, {
                    opacity: 1,
                    y: 0,
                    clipPath: 'inset(0% 0 0 0)',
                    duration: 0.4,
                    stagger: 0.08,
                    ease: 'power4.out',
                }, '-=0.2');
            }

            // Subtitle
            if (subtitleRef.current) {
                gsap.set(subtitleRef.current, { opacity: 0, y: 20 });
                tl.to(subtitleRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3,
                    ease: 'power3.out',
                }, '-=0.2');
            }

            // CTA buttons
            if (ctaRef.current) {
                const buttons = ctaRef.current.querySelectorAll('a');
                gsap.set(buttons, { opacity: 0, y: 15 });
                tl.to(buttons, {
                    opacity: 1,
                    y: 0,
                    duration: 0.3,
                    stagger: 0.06,
                    ease: 'power3.out',
                }, '-=0.15');
            }

            // Bottom info cards
            if (cardsRef.current) {
                const cols = cardsRef.current.querySelectorAll(':scope > div');
                gsap.set(cols, { opacity: 0, y: 30 });
                tl.to(cols, {
                    opacity: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.06,
                    ease: 'power3.out',
                }, '-=0.15');
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="home"
            className="relative min-h-[90vh] flex items-center pt-8 pb-28 overflow-hidden"
            aria-labelledby="hero-heading"
            itemScope
            itemType="https://schema.org/LocalBusiness"
        >
            <meta itemProp="name" content="Perfect Vision Eye Care Clinic" />
            <meta itemProp="description" content="Leading eye clinic in Kumasi, Ghana offering comprehensive eye examinations, glasses, contact lenses, and specialist eye care services." />
            <meta itemProp="telephone" content="+233547484611" />
            <meta itemProp="address" content="KNUST Ayeduase, Near Laud K. Pharmacy, Kumasi, Ghana" />

            {/* Background with parallax */}
            <div ref={bgRef} className="absolute inset-0 z-0">
                <img
                    src="/images/hero-bg.png"
                    alt="Perfect Vision Eye Care Clinic professional atmosphere"
                    className="w-full h-[120%] object-cover will-change-transform"
                    loading="eager"
                    fetchPriority="high"
                />
                <div className="absolute inset-0 bg-brand-dark/60"></div>
            </div>

            <div className="container relative z-10">
                <div className="max-w-3xl">
                    {/* Badge */}
                    <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold mb-6 rounded-full border border-white/20">
                        <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                        <span className="uppercase tracking-wider">Kumasi's Trusted Eye Clinic</span>
                    </div>

                    {/* Heading */}
                    <h1
                        ref={headingRef}
                        id="hero-heading"
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]"
                    >
                        <span data-hero-line className="block overflow-hidden">
                            <span className="block">Clear Vision,</span>
                        </span>
                        <span data-hero-line className="block overflow-hidden">
                            <span className="block text-white/80">Brighter Future</span>
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p ref={subtitleRef} className="text-white/80 text-base lg:text-lg leading-relaxed mb-8 max-w-lg">
                        Experience world-class eye care at Perfect Vision. We combine advanced diagnostic technology with personalized care to protect your most precious sense.
                    </p>

                    {/* CTA Buttons */}
                    <div ref={ctaRef} className="flex flex-wrap gap-3 mb-16">
                        <a
                            href="#appointment"
                            className="magnetic inline-flex items-center gap-2 bg-white text-brand-dark py-3 px-6 text-sm font-semibold rounded-full hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
                        >
                            Book Eye Exam
                            <ArrowRight size={15} strokeWidth={2.5} />
                        </a>
                        <a
                            href="tel:+233547484611"
                            className="magnetic inline-flex items-center gap-2 bg-white/15 backdrop-blur-md text-white border border-white/25 py-3 px-6 text-sm font-semibold rounded-full hover:bg-white/25 transition-all duration-300 whitespace-nowrap"
                        >
                            <Phone size={15} strokeWidth={2.5} />
                            Call Now
                        </a>
                    </div>
                </div>

                {/* Bottom Info Cards */}
                <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-12 gap-0 mx-auto max-w-6xl bg-white rounded-2xl overflow-hidden border border-slate-200">
                    {/* Working Hours */}
                    <div className="lg:col-span-4 p-6 lg:p-8 flex items-start gap-4 border-b lg:border-b-0 lg:border-r border-slate-100">
                        <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center shrink-0">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brand">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-sm font-bold text-text-main mb-3">Working Hours</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-text-muted text-xs font-medium">Mon - Fri</span>
                                    <span className="text-text-main font-bold text-sm">8am - 6pm</span>
                                </div>
                                <div className="h-px bg-slate-100"></div>
                                <div className="flex justify-between items-center">
                                    <span className="text-text-muted text-xs font-medium">Saturday</span>
                                    <span className="text-text-main font-bold text-sm">9am - 3pm</span>
                                </div>
                                <div className="h-px bg-slate-100"></div>
                                <div className="flex justify-between items-center">
                                    <span className="text-text-muted text-xs font-medium">Sunday</span>
                                    <span className="text-warm font-bold text-sm">Closed</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Trust Badges */}
                    <div className="lg:col-span-3 p-6 lg:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50">
                        <h3 className="text-sm font-bold text-text-main mb-4">Accreditations</h3>
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-brand-light rounded-full flex items-center justify-center shrink-0">
                                    <Shield size={14} className="text-brand" />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-text-main">HeFRA Licensed</span>
                                    <span className="text-[10px] text-text-muted">Certified Facility</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-warm-light rounded-full flex items-center justify-center shrink-0">
                                    <Award size={14} className="text-warm" />
                                </div>
                                <div>
                                    <span className="block text-xs font-bold text-text-main">DVLA Approved</span>
                                    <span className="text-[10px] text-text-muted">Official Test Center</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Services List */}
                    <div className="lg:col-span-5 p-6 lg:p-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-text-main">Our Services</h3>
                            <span className="text-[10px] font-bold text-brand uppercase tracking-widest bg-brand-light px-2.5 py-1 rounded-full">
                                8+ Services
                            </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                            {[
                                "Refraction",
                                "Visual Field Test",
                                "DVLA Sight Test",
                                "Paediatric Care",
                                "Stylish Frames",
                                "Tonometry",
                                "Fundus Photography",
                                "OCT Scan"
                            ].map((service) => (
                                <div key={service} className="flex items-center gap-2 text-text-secondary text-xs">
                                    <CheckCircle2 size={14} className="text-brand shrink-0" />
                                    <span className="font-medium">{service}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "LocalBusiness",
                    "name": "Perfect Vision Eye Care Clinic",
                    "image": "https://perfectvisioneyecare.com/logo.jpeg",
                    "@id": "https://perfectvisioneyecare.com",
                    "url": "https://perfectvisioneyecare.com",
                    "telephone": "+233547484611",
                    "priceRange": "$$",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "KNUST Ayeduase, Near Laud K. Pharmacy (Hydes Hostel)",
                        "addressLocality": "Kumasi",
                        "addressRegion": "Ashanti Region",
                        "addressCountry": "GH"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": 6.6885,
                        "longitude": -1.5626
                    },
                    "openingHoursSpecification": [
                        {
                            "@type": "OpeningHoursSpecification",
                            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                            "opens": "08:00",
                            "closes": "18:00"
                        },
                        {
                            "@type": "OpeningHoursSpecification",
                            "dayOfWeek": "Saturday",
                            "opens": "09:00",
                            "closes": "15:00"
                        }
                    ]
                })
            }} />
        </section>
    );
};

export default Hero;
