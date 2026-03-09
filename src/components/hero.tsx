import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section
            id="home"
            className="relative bg-white overflow-hidden"
            aria-labelledby="hero-heading"
            itemScope
            itemType="https://schema.org/LocalBusiness"
        >
            {/* Hidden SEO content for structured data */}
            <meta itemProp="name" content="Perfect Vision Eye Care Clinic" />
            <meta itemProp="description" content="Leading eye clinic in Kumasi, Ghana offering comprehensive eye examinations, glasses, contact lenses, and specialist eye care services." />
            <meta itemProp="telephone" content="+233547484611" />
            <meta itemProp="address" content="KNUST Ayeduase, Near Laud K. Pharmacy, Kumasi, Ghana" />

            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-120px)] py-12 lg:py-0">
                    {/* Left Column: Text Content */}
                    <div className="order-2 lg:order-1">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-light text-brand text-sm font-medium mb-8 rounded-full">
                            <span className="w-2 h-2 bg-brand rounded-full animate-pulse"></span>
                            <span>Leading Eye Care in Kumasi, Ghana</span>
                        </div>

                        <h1
                            id="hero-heading"
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 mb-6 leading-[1.1] tracking-tight"
                            itemProp="name"
                        >
                            Your Vision,{' '}
                            <span className="text-brand">Our Priority</span>
                        </h1>

                        <p className="text-zinc-600 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl" itemProp="description">
                            Experience exceptional eye care at Perfect Vision Eye Care Clinic. From comprehensive eye examinations to premium eyewear, we're here to protect and enhance your sight.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <a
                                href="#appointment"
                                className="btn-primary gap-2 py-4 px-8 text-base"
                                aria-label="Book an eye examination appointment at Perfect Vision Eye Care"
                            >
                                Book Appointment
                                <ArrowRight size={18} />
                            </a>
                            <a
                                href="#services"
                                className="btn-secondary py-4 px-8 text-base"
                                aria-label="Explore our eye care services"
                            >
                                Our Services
                            </a>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-zinc-600">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-brand" />
                                HeFRA Licensed
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-brand" />
                                DVLA Approved
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-brand" />
                                Insurance Accepted
                            </span>
                        </div>
                    </div>

                    {/* Right Column: Hero Image */}
                    <div className="relative order-1 lg:order-2">
                        <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden bg-zinc-100 rounded-2xl">
                            <img
                                src="/founder-rm.png"
                                alt="Perfect Vision Eye Care Clinic founder and lead optometrist in Kumasi, Ghana"
                                className="w-full h-full object-cover"
                                loading="eager"
                                fetchPriority="high"
                                width={600}
                                height={800}
                            />
                            {/* Decorative overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/20 to-transparent"></div>
                        </div>

                        {/* Stats badge */}
                        <div className="absolute -bottom-6 -left-4 lg:-left-8 bg-white shadow-xl shadow-zinc-200/50 p-6 max-w-[200px] rounded-2xl">
                            <span className="block text-4xl font-bold text-brand mb-1">6+</span>
                            <span className="text-zinc-600 text-sm">Years serving Kumasi & Ashanti Region</span>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-brand/20 -z-10"></div>
                        <div className="absolute -bottom-4 -right-8 w-32 h-32 bg-brand-light/50 -z-10"></div>
                    </div>
                </div>
            </div>

            {/* Schema.org LocalBusiness additional data */}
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