import React from 'react';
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

const ServicesSection: React.FC = () => {
    const services = [
        {
            title: "Comprehensive Eye Examination",
            desc: "Complete eye health assessment including vision testing, eye pressure, and retinal examination.",
            icon: <ClipboardList size={22} />,
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Glasses & Spectacles",
            desc: "Quality designer frames and prescription glasses. Wide selection for all budgets.",
            icon: <Glasses size={22} />,
            image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Contact Lens Services",
            desc: "Professional contact lens fitting, assessment, and premium lens solutions.",
            icon: <ScanEye size={22} />,
            image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "DVLA Eye Test",
            desc: "Approved DVLA eye testing center for driver's license requirements.",
            icon: <Car size={22} />,
            image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Paediatric Eye Care",
            desc: "Specialized children's eye examinations for early vision problem detection.",
            icon: <Smile size={22} />,
            image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Low Vision Assessment",
            desc: "Evaluation and visual aids for patients with significant vision impairment.",
            icon: <ZoomIn size={22} />,
            image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Binocular Vision Assessment",
            desc: "Testing eye coordination, depth perception, and visual comfort.",
            icon: <Activity size={22} />,
            image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Corporate Eye Screening",
            desc: "On-site eye examinations for businesses across Kumasi and Ashanti Region.",
            icon: <Building2 size={22} />,
            image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <section
            id="services"
            className="section-lg bg-zinc-50"
            aria-labelledby="services-heading"
            itemScope
            itemType="https://schema.org/MedicalBusiness"
        >
            <div className="container">
                <header className="text-center max-w-2xl mx-auto mb-16">
                    <span className="label mb-4 block">Our Services</span>
                    <h2
                        id="services-heading"
                        className="text-3xl lg:text-4xl font-bold text-zinc-900 mb-6"
                    >
                        Comprehensive Eye Care Services
                    </h2>
                    <p className="text-zinc-600 text-lg">
                        From routine eye exams to specialist consultations, we offer complete
                        eye care services for the whole family at our Kumasi clinic.
                    </p>
                </header>

                <div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    role="list"
                    aria-label="Eye care services offered"
                >
                    {services.map((service, index) => (
                        <article
                            key={index}
                            className="bg-white rounded-2xl overflow-hidden group hover:shadow-xl hover:shadow-zinc-200/50 hover:-translate-y-1 transition-all duration-300 border border-zinc-100"
                            role="listitem"
                            itemScope
                            itemType="https://schema.org/Service"
                        >
                            {/* Image Header */}
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 w-10 h-10 bg-white/95 backdrop-blur-sm rounded-xl flex items-center justify-center text-brand shadow-sm">
                                    {service.icon}
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            {/* Content */}
                            <div className="p-8">
                                <h3
                                    className="text-lg font-bold text-zinc-900 mb-3 group-hover:text-brand transition-colors"
                                    itemProp="name"
                                >
                                    {service.title}
                                </h3>
                                <p
                                    className="text-zinc-600 text-sm leading-relaxed"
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

                {/* Additional services note */}
                <div className="mt-16 bg-white p-8 lg:p-12 rounded-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-xl font-semibold text-zinc-900 mb-4">
                                Eyewear & Products
                            </h3>
                            <ul className="space-y-3 text-zinc-600">
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0"></span>
                                    Quality Designer Spectacle Frames & Accessories
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0"></span>
                                    Prescription & Fashion Sunglasses
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0"></span>
                                    Contact Lenses & Solutions
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-brand mt-2 flex-shrink-0"></span>
                                    Low Vision Aids & Magnifiers
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-zinc-900 mb-4">
                                Extended Services
                            </h3>
                            <ul className="space-y-3 text-zinc-600">
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-accent mt-2 flex-shrink-0"></span>
                                    Eye Health Outreaches & Mobile Eye Care
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-accent mt-2 flex-shrink-0"></span>
                                    Glasses Dispensing & Repairs
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-accent mt-2 flex-shrink-0"></span>
                                    Blood Glucose & BP Screening
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-accent mt-2 flex-shrink-0"></span>
                                    Training & Eye Health Education
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* CTA for booking */}
                <div className="mt-12 text-center">
                    <a
                        href="#appointment"
                        className="btn-primary gap-2 py-4 px-10"
                        aria-label="Book an appointment for any of our eye care services"
                    >
                        Book Your Eye Exam
                        <ArrowRight size={18} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;