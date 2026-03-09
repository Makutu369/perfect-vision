import React from 'react';
import { ArrowRight, Quote, Star } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const BlogAndTestimonial: React.FC = () => {
    const blogPosts = [
        {
            category: "Eye Health",
            date: "Jan 15, 2024",
            title: "5 Signs You Need an Eye Examination",
            excerpt: "Early detection is key to preventing vision loss. Learn the warning signs."
        },
        {
            category: "Children's Vision",
            date: "Dec 28, 2023",
            title: "Why Annual Eye Tests Matter for Kids",
            excerpt: "Vision problems can affect your child's learning and development."
        }
    ];

    return (
        <section className="section-lg bg-zinc-50" id="blog">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left Side: Blog Preview */}
                    <div>
                        <span className="label mb-4 block">From Our Blog</span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-zinc-900 mb-8">
                            Eye Care Insights
                        </h2>

                        <div className="space-y-6">
                            {blogPosts.map((post, index) => (
                                <article
                                    key={index}
                                    className="bg-white p-6 rounded-2xl group hover:shadow-lg hover:shadow-zinc-100 transition-all cursor-pointer"
                                >
                                    <div className="flex items-center gap-3 text-sm mb-3">
                                        <span className="text-brand font-medium">{post.category}</span>
                                        <span className="text-zinc-300">•</span>
                                        <span className="text-zinc-500">{post.date}</span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-zinc-900 mb-2 group-hover:text-brand transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-zinc-600 text-sm leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                </article>
                            ))}
                        </div>

                        <a
                            href="/blog"
                            className="inline-flex items-center gap-2 mt-8 text-brand font-semibold hover:gap-3 transition-all"
                        >
                            View All Articles <ArrowRight size={18} />
                        </a>
                    </div>

                    {/* Right Side: Testimonial */}
                    <div className="bg-white p-10 lg:p-12 rounded-2xl flex flex-col justify-center">
                        <div className="flex gap-1 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                            ))}
                        </div>

                        <blockquote className="mb-8">
                            <p className="text-xl lg:text-2xl text-zinc-900 leading-relaxed font-medium">
                                "The team at Perfect Vision Eye Care provided exceptional service. Their thorough examination and professional advice gave me confidence in my eye health. Highly recommended!"
                            </p>
                        </blockquote>

                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-zinc-100 rounded-full overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                                    alt="Dr. Julius Sarfo"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h4 className="font-semibold text-zinc-900">Dr. Julius Sarfo</h4>
                                <p className="text-zinc-500 text-sm">Research Fellow, KNUST</p>
                            </div>
                        </div>

                        {/* More testimonial indicators */}
                        <div className="mt-10 pt-8 border-t border-zinc-100 flex items-center justify-between">
                            <p className="text-zinc-500 text-sm">Join our satisfied patients</p>
                            <a href="#appointment" className="text-brand font-semibold text-sm hover:underline">
                                Book Your Visit →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogAndTestimonial;