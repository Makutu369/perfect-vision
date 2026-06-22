import React, { useEffect, useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTAStrip: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (textRef.current) {
                gsap.set(textRef.current, { opacity: 0, y: 40 });
                gsap.to(textRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }

            if (buttonsRef.current) {
                const btns = buttonsRef.current.querySelectorAll('a');
                gsap.set(btns, { opacity: 0, y: 20 });
                gsap.to(btns, {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-16 md:py-20 bg-brand-dark">
            <div className="container">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                    <div ref={textRef} className="max-w-xl">
                        <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 leading-tight">
                            Your Vision is Our Priority
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed">
                            Don't wait until problems arise. Regular eye exams can detect conditions early,
                            when they're most treatable. Schedule your comprehensive eye examination today.
                        </p>
                    </div>

                    <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a
                            href="#appointment"
                            className="magnetic inline-flex items-center justify-center gap-2 bg-white text-brand-dark py-3 px-6 font-bold rounded-full hover:bg-slate-50 transition-all duration-200 text-sm"
                        >
                            Book Appointment
                            <ArrowRight size={16} />
                        </a>
                        <a
                            href="tel:+233547484611"
                            className="magnetic inline-flex items-center justify-center gap-2 border border-white/30 text-white py-3 px-6 font-bold rounded-full hover:bg-white/10 transition-all duration-200 text-sm"
                        >
                            <Phone size={16} />
                            Call Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTAStrip;
