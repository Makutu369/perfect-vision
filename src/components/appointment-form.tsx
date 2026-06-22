import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, Clock, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

const AppointmentForm: React.FC = () => {
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (leftRef.current) {
                gsap.set(leftRef.current, { opacity: 0, x: -60 });
                gsap.to(leftRef.current, {
                    opacity: 1,
                    x: 0,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none none',
                    },
                });
            }

            if (rightRef.current) {
                gsap.set(rightRef.current, { opacity: 0, x: 60 });
                gsap.to(rightRef.current, {
                    opacity: 1,
                    x: 0,
                    duration: 0.9,
                    delay: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                        toggleActions: 'play none none none',
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const res = await fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' },
            });

            if (res.ok) {
                setSubmitted(true);
                form.reset();
            }
        } catch {
            // silent
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section ref={sectionRef} id="appointment" className="py-16 md:py-24 bg-white">
            <div className="container">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 overflow-hidden rounded-2xl border border-slate-200">
                        {/* Left: Contact Info */}
                        <div ref={leftRef} className="lg:col-span-2 p-8 lg:p-10 bg-brand-dark text-white">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20 mb-5">
                                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                <span className="text-[10px] font-bold uppercase tracking-widest">Book Appointment</span>
                            </div>

                            <h2 className="text-xl lg:text-2xl font-bold mb-3 text-white leading-tight">
                                Schedule Your Eye Examination
                            </h2>
                            <p className="text-white/70 leading-relaxed mb-8 text-sm">
                                Fill out the form and our team will get back to you within 24 hours to confirm your appointment.
                            </p>

                            <div className="space-y-4 pt-6 border-t border-white/10">
                                <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-white hover:text-white/80 transition-colors group">
                                    <div className="w-10 h-10 bg-white/10 rounded-full group-hover:bg-white/20 flex items-center justify-center transition-all duration-200">
                                        <Phone size={16} />
                                    </div>
                                    <div>
                                        <span className="block text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Call Us</span>
                                        <span className="font-semibold text-sm">{COMPANY_INFO.phone}</span>
                                    </div>
                                </a>

                                <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-3 text-white hover:text-white/80 transition-colors group">
                                    <div className="w-10 h-10 bg-white/10 rounded-full group-hover:bg-white/20 flex items-center justify-center transition-all duration-200">
                                        <Mail size={16} />
                                    </div>
                                    <div>
                                        <span className="block text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Email</span>
                                        <span className="font-semibold text-xs break-all">{COMPANY_INFO.email}</span>
                                    </div>
                                </a>

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <Clock size={16} />
                                    </div>
                                    <div>
                                        <span className="block text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Hours</span>
                                        <span className="text-xs text-white/90">{COMPANY_INFO.hours.weekdays}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <MapPin size={16} />
                                    </div>
                                    <div>
                                        <span className="block text-white/50 text-[10px] uppercase tracking-wider mb-0.5">Location</span>
                                        <span className="text-xs text-white/90">KNUST Ayeduase, Kumasi</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Form */}
                        <div ref={rightRef} className="lg:col-span-3 p-8 lg:p-10 bg-white">
                            {submitted ? (
                                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                                    <div className="w-14 h-14 bg-brand-light rounded-full flex items-center justify-center mb-4">
                                        <CheckCircle2 size={28} className="text-brand" />
                                    </div>
                                    <h3 className="text-lg font-bold text-text-main mb-2">Request Received!</h3>
                                    <p className="text-text-muted text-sm mb-6">
                                        We'll get back to you within 24 hours to confirm your appointment.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="text-brand text-sm font-semibold hover:underline"
                                    >
                                        Submit another request
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="name" className="text-xs font-semibold text-text-main">Full Name</label>
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                required
                                                placeholder="Enter your full name"
                                                className="bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-full focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 text-sm text-text-main placeholder:text-text-muted/50 transition-all duration-200"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="phone" className="text-xs font-semibold text-text-main">Phone Number</label>
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                required
                                                placeholder="Your phone number"
                                                className="bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-full focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 text-sm text-text-main placeholder:text-text-muted/50 transition-all duration-200"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="date" className="text-xs font-semibold text-text-main">Preferred Date</label>
                                            <input
                                                id="date"
                                                name="date"
                                                type="date"
                                                className="bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-full focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 text-sm text-text-main transition-all duration-200"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="service" className="text-xs font-semibold text-text-main">Service Type</label>
                                            <select
                                                id="service"
                                                name="service"
                                                className="bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-full focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 text-sm text-text-main transition-all duration-200 appearance-none"
                                            >
                                                <option>Eye Examination</option>
                                                <option>DVLA Eye Test</option>
                                                <option>Contact Lens Fitting</option>
                                                <option>Glasses Consultation</option>
                                                <option>Paediatric Eye Care</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="message" className="text-xs font-semibold text-text-main">Additional Information</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder="Tell us about your eye care needs..."
                                            rows={3}
                                            className="bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-2xl focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 text-sm text-text-main placeholder:text-text-muted/50 resize-none transition-all duration-200"
                                        ></textarea>
                                    </div>

                                    {/* Honeypot */}
                                    <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="magnetic bg-brand text-white w-full justify-center py-3 font-semibold rounded-full inline-flex items-center gap-2 text-sm hover:bg-brand-dark transition-colors duration-200 disabled:opacity-50"
                                    >
                                        {submitting ? 'Sending...' : (
                                            <>Request Appointment <ArrowRight size={16} /></>
                                        )}
                                    </button>

                                    <p className="text-text-muted text-xs text-center">
                                        Walk-ins are also welcome during our opening hours
                                    </p>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;
