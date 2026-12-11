import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BlogAndTestimonial: React.FC = () => {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (leftRef.current) {
                const items = leftRef.current.querySelectorAll('[data-stagger]');
                gsap.set(items, { opacity: 0, y: 40 });
                gsap.to(items, {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: leftRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }

            if (rightRef.current) {
                gsap.set(rightRef.current, { opacity: 0, y: 50 });
                gsap.to(rightRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: rightRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const blogPosts = [
        {
            category: "Eye Health",
            date: "Jan 15",
            title: "5 Signs You Need an Eye Examination",
            excerpt: "Early detection is key to preventing vision loss. Learn the warning signs.",
            readTime: "4 min read"
        },
        {
            category: "Children's Vision",
            date: "Dec 28",
            title: "Why Annual Eye Tests Matter for Kids",
            excerpt: "Vision problems can affect your child's learning and development.",
            readTime: "3 min read"
        }
    ];

    const testimonials = [
        {
            name: "Richmond Dagadu",
            role: "Patient",
            content: "At Perfect Vision Eye Care Centre, they make your vision their priority. Their experienced team uses advanced technology to provide top-quality eye care tailored to your needs.",
            rating: 5
        },
        {
            name: "Irene Oduro",
            role: "Patient",
            content: "Perfect Vision Eye Care Centre is your one-stop destination for world-class eye care. They combine cutting-edge technology with expert professionals to meet all your vision needs.",
            rating: 5
        },
        {
            name: "Kojo Mawuli",
            role: "Patient",
            content: "Perfect Vision Eye Clinic stands out as a leader in eye care, offering exceptional patient services while also providing high-quality training for aspiring optometrists.",
            rating: 5
        }
    ];

    const handleNext = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        setTimeout(() => setIsAnimating(false), 500);
    };

    const handlePrev = () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        setTimeout(() => setIsAnimating(false), 500);
    };

    return (
        <section ref={sectionRef} className="py-16 md:py-24 bg-slate-50" id="blog">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                    {/* Blog */}
                    <div ref={leftRef}>
                        <span data-stagger className="label mb-3 block">From Our Blog</span>
                        <h2 data-stagger className="text-2xl lg:text-3xl font-bold text-text-main mb-6">
                            Eye Care Insights
                        </h2>

                        <div className="space-y-4">
                            {blogPosts.map((post, index) => (
                                <article
                                    key={index}
                                    data-stagger
                                    className="group bg-white p-5 rounded-xl border border-slate-100 hover:border-brand/20 transition-all duration-200 cursor-pointer"
                                >
                                    <div className="flex items-center gap-2 text-xs mb-2">
                                        <span className="text-brand font-semibold bg-brand-light px-2.5 py-0.5 rounded-full">{post.category}</span>
                                        <span className="text-slate-300">•</span>
                                        <span className="text-text-muted">{post.date}</span>
                                        <span className="text-slate-300">•</span>
                                        <span className="text-text-muted">{post.readTime}</span>
                                    </div>
                                    <h3 className="text-base font-bold text-text-main mb-1 group-hover:text-brand transition-colors duration-200">
                                        {post.title}
                                    </h3>
                                    <p className="text-text-muted text-xs leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <a
                            href="/blog/"
                            data-stagger
                            className="inline-flex items-center gap-1.5 mt-6 text-brand text-sm font-semibold hover:gap-2.5 transition-all duration-200 group"
                        >
                            View All Articles
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                    {/* Testimonials */}
                    <div ref={rightRef} className="bg-white p-8 rounded-xl border border-slate-100 flex flex-col justify-center">
                        <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                            <div className="flex gap-0.5 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className="fill-warm text-warm" />
                                ))}
                            </div>

                            <blockquote className="mb-6">
                                <p className="text-base text-text-main leading-relaxed font-medium">
                                    "{testimonials[activeTestimonial].content}"
                                </p>
                            </blockquote>

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-brand-light rounded-full flex items-center justify-center text-brand shrink-0">
                                    <Quote size={16} />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="font-bold text-text-main text-sm truncate">
                                        {testimonials[activeTestimonial].name}
                                    </h4>
                                    <p className="text-text-muted text-xs">{testimonials[activeTestimonial].role}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                            <div className="flex gap-1.5">
                                <button
                                    onClick={handlePrev}
                                    className="w-8 h-8 rounded-full border border-slate-200 text-text-muted hover:text-brand hover:border-brand flex items-center justify-center transition-all duration-200"
                                    aria-label="Previous testimonial"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="w-8 h-8 rounded-full border border-slate-200 text-text-muted hover:text-brand hover:border-brand flex items-center justify-center transition-all duration-200"
                                    aria-label="Next testimonial"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                            <div className="flex gap-1.5">
                                {testimonials.map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveTestimonial(i)}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${i === activeTestimonial ? 'w-6 bg-brand' : 'w-1.5 bg-slate-200 hover:bg-slate-300'}`}
                                        aria-label={`Go to testimonial ${i + 1}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogAndTestimonial;
