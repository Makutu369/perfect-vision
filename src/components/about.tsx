import React, { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax background
            if (bgRef.current) {
                gsap.to(bgRef.current.querySelector('img'), {
                    yPercent: 15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }

            // Card reveal
            if (cardRef.current) {
                gsap.set(cardRef.current, { opacity: 0, y: 60, scale: 0.97 });
                gsap.to(cardRef.current, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }

            // Stats counter animation
            if (statsRef.current) {
                const statEls = statsRef.current.querySelectorAll('[data-stat]');
                gsap.set(statEls, { opacity: 0, y: 30 });
                gsap.to(statEls, {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: statsRef.current,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                    },
                });

                // Animate counter numbers
                statEls.forEach((el) => {
                    const target = parseInt(el.getAttribute('data-stat-value') || '0');
                    const suffix = el.getAttribute('data-suffix') || '';
                    const obj = { val: 0 };
                    gsap.to(obj, {
                        val: target,
                        duration: 2,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: el,
                            start: 'top 90%',
                            toggleActions: 'play none none none',
                        },
                        onUpdate: () => {
                            el.textContent = Math.round(obj.val) + suffix;
                        },
                    });
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const stats = [
        { value: 5000, suffix: '+', label: "Patients Served" },
        { value: 8, suffix: '+', label: "Core Services" },
        { value: 100, suffix: '%', label: "HeFRA Licensed" }
    ];

    return (
        <section
            ref={sectionRef}
            className="relative py-20 overflow-hidden"
            id="about"
            aria-labelledby="about-heading"
            itemScope
            itemType="https://schema.org/AboutPage"
        >
            {/* Background with parallax */}
            <div ref={bgRef} className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2000"
                    alt="Perfect Vision Eye Care Clinic - Modern eye examination room"
                    className="w-full h-[120%] object-cover will-change-transform"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-dark/75"></div>
            </div>

            <div className="container relative z-10">
                <div className="max-w-4xl mx-auto">
                    <div ref={cardRef} className="bg-white/95 backdrop-blur-xl p-8 lg:p-12 rounded-3xl border border-slate-200">
                        <div itemProp="mainContentOfPage">
                            <span className="label mb-4 block">About Our Clinic</span>

                            <h2
                                id="about-heading"
                                className="text-2xl lg:text-3xl font-extrabold text-text-main mb-5 leading-tight"
                            >
                                Leading Eye Care Provider in{' '}
                                <span className="text-brand">Kumasi, Ghana</span>
                            </h2>

                            <div className="space-y-3 text-text-secondary text-sm leading-relaxed mb-6">
                                <p itemProp="description">
                                    Perfect Vision Eye Care Clinic has been the trusted choice for comprehensive eye care in Kumasi and the Ashanti Region. Located at KNUST Ayeduase, we combine modern diagnostic technology with compassionate patient care.
                                </p>
                                <p>
                                    Our team of experienced optometrists is dedicated to protecting and enhancing your vision through personalized care plans, quality eyewear, and professional advice.
                                </p>
                            </div>

                            {/* Trust Badges */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                                <div className="flex items-center gap-3 p-3 rounded-full bg-brand-light border border-brand/10">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                                        <img loading="lazy" decoding="async" src="/hefra.png" alt="" className='w-7' />
                                    </div>
                                    <div>
                                        <span className="block font-bold text-text-main text-xs">HeFRA Licensed</span>
                                        <span className="text-text-muted text-[10px] font-medium">Accredited Facility</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-full bg-slate-50 border border-slate-100">
                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                                        <img loading="lazy" decoding="async" src="/dvla.webp" alt="" className='w-7' />
                                    </div>
                                    <div>
                                        <span className="block font-bold text-text-main text-xs">DVLA Approved</span>
                                        <span className="text-text-muted text-[10px] font-medium">Official Test Center</span>
                                    </div>
                                </div>
                            </div>

                            {/* Stats */}
                            <div ref={statsRef} className="flex flex-wrap gap-8">
                                {stats.map((stat, index) => (
                                    <div key={index} data-stat data-stat-value={stat.value} data-suffix={stat.suffix}>
                                        <span
                                            className="block text-2xl lg:text-3xl font-black text-brand mb-0.5"
                                        >
                                            0{stat.suffix}
                                        </span>
                                        <span className="text-text-muted text-[10px] font-bold uppercase tracking-widest">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
