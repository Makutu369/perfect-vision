import React from 'react';
import { Phone, Mail, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const AppointmentForm: React.FC = () => {
    return (
        <section id="appointment" className="section-lg bg-white">
            <div className="container">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 overflow-hidden shadow-xl shadow-zinc-200/50 rounded-2xl">
                        {/* Left: Contact Info */}
                        <div className="lg:col-span-2 p-10 lg:p-12 bg-zinc-900 text-white">
                            <span className="label text-brand-light mb-4 block">Book Appointment</span>
                            <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-white">
                                Schedule Your<br />Eye Examination
                            </h2>
                            <p className="text-zinc-400 leading-relaxed mb-10">
                                Fill out the form and our team will get back to you within 24 hours to confirm your appointment.
                            </p>

                            <div className="space-y-6 pt-8 border-t border-zinc-800">
                                <a href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`} className="flex items-center gap-4 text-white hover:text-brand transition-colors group">
                                    <div className="w-12 h-12 bg-zinc-800 rounded-xl group-hover:bg-brand flex items-center justify-center transition-colors">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <span className="block text-zinc-500 text-xs uppercase tracking-wider mb-1">Call Us</span>
                                        <span className="font-semibold">{COMPANY_INFO.phone}</span>
                                    </div>
                                </a>

                                <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-4 text-white hover:text-brand transition-colors group">
                                    <div className="w-12 h-12 bg-zinc-800 rounded-xl group-hover:bg-brand flex items-center justify-center transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <span className="block text-zinc-500 text-xs uppercase tracking-wider mb-1">Email</span>
                                        <span className="font-semibold text-sm break-all">{COMPANY_INFO.email}</span>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <span className="block text-zinc-500 text-xs uppercase tracking-wider mb-1">Hours</span>
                                        <span className="text-sm text-zinc-300">{COMPANY_INFO.hours.weekdays}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Actual Form */}
                        <div className="lg:col-span-3 p-10 lg:p-12 bg-zinc-50">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-zinc-700">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="Enter your name"
                                            className="bg-white border border-zinc-200 px-4 py-3 rounded-xl focus:outline-none focus:border-brand text-zinc-900 placeholder:text-zinc-400 transition-colors"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-zinc-700">Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="Your phone number"
                                            className="bg-white border border-zinc-200 px-4 py-3 rounded-xl focus:outline-none focus:border-brand text-zinc-900 placeholder:text-zinc-400 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-zinc-700">Preferred Date</label>
                                        <input
                                            type="date"
                                            className="bg-white border border-zinc-200 px-4 py-3 rounded-xl focus:outline-none focus:border-brand text-zinc-900 transition-colors"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <label className="text-sm font-medium text-zinc-700">Service Type</label>
                                        <select className="bg-white border border-zinc-200 px-4 py-3 rounded-xl focus:outline-none focus:border-brand text-zinc-900 transition-colors appearance-none">
                                            <option>Eye Examination</option>
                                            <option>DVLA Eye Test</option>
                                            <option>Contact Lens Fitting</option>
                                            <option>Glasses Consultation</option>
                                            <option>Paediatric Eye Care</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-zinc-700">Additional Information</label>
                                    <textarea
                                        placeholder="Tell us about your eye care needs..."
                                        rows={4}
                                        className="bg-white border border-zinc-200 px-4 py-3 rounded-xl focus:outline-none focus:border-brand text-zinc-900 placeholder:text-zinc-400 resize-none transition-colors"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn-primary w-full py-4 text-base"
                                >
                                    Request Appointment
                                </button>

                                <p className="text-zinc-500 text-sm text-center">
                                    Walk-ins are also welcome during our opening hours
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppointmentForm;