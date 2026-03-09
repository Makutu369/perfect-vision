import React from 'react';
import { Award, Users, Clock } from 'lucide-react';

const AboutSection: React.FC = () => {
    const stats = [
        { value: "6+", label: "Years of Service" },
        { value: "5000+", label: "Patients Served" },
        { value: "8", label: "Core Services" }
    ];

    return (
        <section
            className="section-lg bg-white"
            id="about"
            aria-labelledby="about-heading"
            itemScope
            itemType="https://schema.org/AboutPage"
        >
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image Content - Left Side */}
                    <div className="relative">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
                                alt="Perfect Vision Eye Care Clinic - Modern eye examination room in Kumasi, Ghana"
                                className="w-full h-full object-cover"
                                loading="lazy"
                                width={1000}
                                height={1250}
                            />
                        </div>

                        {/* Established badge */}
                        <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-brand text-white p-6 lg:p-8 rounded-2xl">
                            <span className="block text-3xl lg:text-4xl font-bold mb-1">Since</span>
                            <span className="block text-3xl lg:text-4xl font-bold">2018</span>
                        </div>

                        {/* Decorative */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-brand/20 -z-10"></div>
                    </div>

                    {/* Text Content - Right Side */}
                    <div itemProp="mainContentOfPage">
                        <span className="label mb-4 block">About Our Clinic</span>

                        <h2
                            id="about-heading"
                            className="text-3xl lg:text-4xl font-bold text-zinc-900 mb-6"
                        >
                            Leading Eye Care Provider in Kumasi, Ghana
                        </h2>

                        <p className="text-zinc-600 text-lg leading-relaxed mb-6" itemProp="description">
                            Since 2018, Perfect Vision Eye Care Clinic has been the trusted choice for comprehensive eye care in Kumasi and the Ashanti Region. Located at KNUST Ayeduase, we combine modern diagnostic technology with compassionate patient care.
                        </p>

                        <p className="text-zinc-600 leading-relaxed mb-10">
                            Our team of experienced optometrists is dedicated to protecting and enhancing your vision through personalized care plans, quality eyewear, and professional advice. We are licensed by HeFRA and an approved DVLA Eye Test Center.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mb-10 py-8 border-y border-zinc-100">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <span className="block text-2xl lg:text-3xl font-bold text-brand mb-1">{stat.value}</span>
                                    <span className="text-zinc-500 text-sm">{stat.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-brand-light text-brand flex items-center justify-center rounded-xl">
                                    <Award size={24} />
                                </div>
                                <div>
                                    <span className="block font-semibold text-zinc-900 text-sm">HeFRA Licensed</span>
                                    <span className="text-zinc-500 text-xs">Accredited Facility</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-accent-light text-accent flex items-center justify-center rounded-xl">
                                    <Users size={24} />
                                </div>
                                <div>
                                    <span className="block font-semibold text-zinc-900 text-sm">DVLA Approved</span>
                                    <span className="text-zinc-500 text-xs">Official Test Center</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;