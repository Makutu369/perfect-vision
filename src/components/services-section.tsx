import React, { useEffect, useRef } from 'react';
import {
    ArrowRight,
    ClipboardList,
    Glasses,
    ScanEye,
    ZoomIn,
    Activity,
    Stethoscope,
    Smile,
    Building2,
    Car
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection: React.FC = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const additionalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header reveal
            if (headerRef.current) {
                gsap.set(headerRef.current, { opacity: 0, y: 40 });
                gsap.to(headerRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }

            // Service cards stagger
            if (gridRef.current) {
                const cards = gridRef.current.querySelectorAll('[data-stagger]');
                gsap.set(cards, { opacity: 0, y: 60, scale: 0.95 });
                gsap.to(cards, {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    stagger: 0.08,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }

            // Additional services reveal
            if (additionalRef.current) {
                gsap.set(additionalRef.current, { opacity: 0, y: 40 });
                gsap.to(additionalRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: additionalRef.current,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const services = [
        {
            title: "Comprehensive Eye Examination",
            desc: "Complete eye health assessment including vision testing, eye pressure, and retinal examination.",
            icon: <ClipboardList size={20} />,
            image: "/images/comprehensive-eye.webp",
        },
        {
            title: "Glasses & Spectacles",
            desc: "Quality designer frames and prescription glasses. Wide selection for all budgets.",
            icon: <Glasses size={20} />,
            image: "/images/glasses.webp",
        },
        {
            title: "Contact Lens Services",
            desc: "Professional contact lens fitting, assessment, and premium lens solutions.",
            icon: <ScanEye size={20} />,
            image: "/images/contact-lens.webp",
        },
        {
            title: "DVLA Eye Test",
            desc: "Approved DVLA eye testing center for driver's license requirements.",
            icon: <Car size={20} />,
            image: "/dvla.webp",
        },
        {
            title: "Paediatric Eye Care",
            desc: "Specialized children's eye examinations for early vision problem detection.",
            icon: <Smile size={20} />,
            image: "/images/pediatric.webp",
        },
        {
            title: "Low Vision Assessment",
            desc: "Evaluation and visual aids for patients with significant vision impairment.",
            icon: <ZoomIn size={20} />,
            image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Binocular Vision Assessment",
            desc: "Testing eye coordination, depth perception, and visual comfort.",
            icon: <Activity size={20} />,
            image: "/images/binocular.webp"
        },
        {
            title: "Corporate Eye Screening",
            desc: "On-site eye examinations for businesses across Kumasi and Ashanti Region.",
            icon: <Building2 size={20} />,
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <section
            ref={sectionRef}
            id="services"
            className="py-16 md:py-24 bg-white"
            aria-labelledby="services-heading"
            itemScope
            itemType="https://schema.org/MedicalBusiness"
        >
            <div className="container">
                <header ref={headerRef} className="text-center max-w-2xl mx-auto mb-12">
                    <span className="label mb-3 block">Our Services</span>
                    <h2
                        id="services-heading"
                        className="text-2xl lg:text-3xl font-bold text-text-main mb-4"
                    >
                        Comprehensive Eye Care Services
                    </h2>
                    <p className="text-text-muted text-base">
                        From routine eye exams to specialist consultations, we offer complete
                        eye care services for the whole family at our Kumasi clinic.
                    </p>
                </header>

                <div
                    ref={gridRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
                    role="list"
                    aria-label="Eye care services offered"
                >
                    {services.map((service, index) => (
                        <article
                            key={index}
                            data-stagger
                            className="group relative bg-white rounded-xl overflow-hidden border border-slate-100 hover:border-brand/20 hover:bg-brand-light/30 transition-all duration-300"
                            role="listitem"
                            itemScope
                            itemType="https://schema.org/Service"
                        >
                            <div className="relative h-40 overflow-hidden bg-slate-100">
                                <img loading="lazy" decoding="async"
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="absolute top-3 left-3 w-9 h-9 bg-white rounded-full flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white transition-all duration-300">
                                    {service.icon}
                                </div>
                            </div>

                            <div className="p-5">
                                <h3
                                    className="text-sm font-bold text-text-main mb-1.5 group-hover:text-brand transition-colors duration-200"
                                    itemProp="name"
                                >
                                    {service.title}
                                </h3>
                                <p
                                    className="text-text-muted text-xs leading-relaxed"
                                    itemProp="description"
                                >
                                    {service.desc}
                                </p>
                            </div>
                            <meta itemProp="provider" content="Perfect Vision Eye Care Clinic" />
                            <meta itemProp="areaServed" content="Kumasi, Ghana" />
                        </article>
                    ))}
                </div>

                {/* Additional Services */}
                <div ref={additionalRef} className="mt-12 bg-slate-50 p-6 lg:p-8 rounded-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h3 className="text-base font-bold text-text-main mb-3 flex items-center gap-2">
                                <div className="w-7 h-7 bg-brand-light rounded-full flex items-center justify-center">
                                    <Glasses size={14} className="text-brand" />
                                </div>
                                Eyewear & Products
                            </h3>
                            <ul className="space-y-2 text-text-secondary">
                                {[
                                    "Quality Designer Spectacle Frames & Accessories",
                                    "Prescription & Fashion Sunglasses",
                                    "Contact Lenses & Solutions",
                                    "Low Vision Aids & Magnifiers"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <span className="w-1 h-1 bg-brand rounded-full shrink-0"></span>
                                        <span className="text-xs">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-text-main mb-3 flex items-center gap-2">
                                <div className="w-7 h-7 bg-accent-light rounded-full flex items-center justify-center">
                                    <Stethoscope size={14} className="text-accent" />
                                </div>
                                Extended Services
                            </h3>
                            <ul className="space-y-2 text-text-secondary">
                                {[
                                    "Eye Health Outreaches & Mobile Eye Care",
                                    "Glasses Dispensing & Repairs",
                                    "Blood Glucose & BP Screening",
                                    "Training & Eye Health Education"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <span className="w-1 h-1 bg-accent rounded-full shrink-0"></span>
                                        <span className="text-xs">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-10 text-center">
                    <a
                        href="#appointment"
                        className="magnetic btn-primary gap-2 py-3 px-8"
                        aria-label="Book an appointment for any of our eye care services"
                    >
                        Book Your Eye Exam
                        <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
