import React, { useEffect, useRef } from 'react';
import { Eye, Heart, Glasses, Shield } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FeatureIcons: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = sectionRef.current?.querySelectorAll('[data-stagger]');
            if (!cards || cards.length === 0) return;

            gsap.set(cards, { opacity: 0, y: 50, scale: 0.95 });
            gsap.to(cards, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const features = [
        {
            icon: <Eye size={24} strokeWidth={1.5} />,
            title: "Comprehensive Exams",
            desc: "Thorough eye health assessments using advanced diagnostic technology for all ages",
            color: "brand"
        },
        {
            icon: <Heart size={24} strokeWidth={1.5} />,
            title: "Paediatric Care",
            desc: "Specialized gentle eye care for children's developing vision",
            color: "warm"
        },
        {
            icon: <Glasses size={24} strokeWidth={1.5} />,
            title: "Quality Eyewear",
            desc: "Premium designer frames and precision prescription lenses",
            color: "accent"
        },
        {
            icon: <Shield size={24} strokeWidth={1.5} />,
            title: "DVLA Certified",
            desc: "Official DVLA-approved eye testing center for driver's license",
            color: "brand"
        }
    ];

    return (
        <section ref={sectionRef} className="py-12 md:py-16 bg-white border-b border-slate-100">
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            data-stagger
                            className="group relative p-6 rounded-2xl bg-slate-50 hover:bg-white hover:border-brand/20 border border-transparent transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                                feature.color === 'brand' ? 'bg-brand-light text-brand group-hover:bg-brand group-hover:text-white' :
                                feature.color === 'warm' ? 'bg-warm-light text-warm group-hover:bg-warm group-hover:text-white' :
                                'bg-accent-light text-accent group-hover:bg-accent group-hover:text-white'
                            }`}>
                                {feature.icon}
                            </div>

                            <h3 className="text-base font-bold text-text-main mb-2 group-hover:text-brand transition-colors duration-200">
                                {feature.title}
                            </h3>
                            <p className="text-text-muted text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureIcons;
