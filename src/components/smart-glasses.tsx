import React from 'react';
import { ShoppingCart, Camera, Monitor, HardDrive, Cpu, Package } from 'lucide-react';

const SmartGlasses = () => {
    return (
        <section className="section-md bg-zinc-50 overflow-hidden">
            <div className="container">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                    <div className="flex items-center gap-4">
                        <img loading="lazy" decoding="async" src="/logo.jpeg" alt="Perfect Vision Logo" className="h-10 w-auto" />
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-900 tracking-tight">
                            Smart Recording Glasses
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Hero Feature */}
                    <div className="md:col-span-4 bg-white rounded-3xl p-8 border border-zinc-200 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[500px]">
                        <div className="relative z-10">
                            <h3 className="text-3xl font-bold mb-4 leading-tight">Popular Security Gadget</h3>
                            <button className="btn-primary flex items-center gap-2">
                                <ShoppingCart size={18} />
                                Shop Now
                            </button>
                        </div>
                        <img loading="lazy" decoding="async" 
                            src="/images/smart-glasses-hero.webp" 
                            alt="Person wearing smart glasses" 
                            className="absolute bottom-0 right-0 w-full h-auto object-cover object-bottom"
                        />
                    </div>

                    {/* Features & Gallery Column */}
                    <div className="md:col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Built-in Camera */}
                        <div className="bg-white rounded-3xl p-6 border border-zinc-200 shadow-sm flex gap-4">
                            <div className="shrink-0">
                                <div className="p-3 bg-brand/10 rounded-2xl text-brand">
                                    <Camera size={24} />
                                </div>
                            </div>
                            <div>
                                <h4 className="text-lg font-bold mb-2">Built-in Camera Lens</h4>
                                <p className="text-sm text-zinc-600">Capture important moments clearly with the discreet 1080p camera.</p>
                                <img loading="lazy" decoding="async" src="/images/smart-glasses-lens.webp" alt="Camera lens detail" className="mt-4 rounded-xl w-full h-32 object-cover" />
                            </div>
                        </div>

                        {/* Lightweight */}
                        <div className="bg-white rounded-3xl p-6 border border-zinc-200 shadow-sm flex gap-4">
                            <div className="shrink-0">
                                <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                                    <Monitor size={24} />
                                </div>
                            </div>
                            <div>
                                <h4 className="text-lg font-bold mb-2">Lightweight</h4>
                                <p className="text-sm text-zinc-600">Comfortable for all-day wear, weighing no more than standard glasses.</p>
                                <img loading="lazy" decoding="async" src="/images/smart-glasses-hero.webp" alt="Lightweight glasses" className="mt-4 rounded-xl w-full h-32 object-cover grayscale opacity-50" />
                            </div>
                        </div>

                        {/* Video Gallery */}
                        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-zinc-200 shadow-sm">
                            <h4 className="text-xl font-bold mb-6">Video Gallery</h4>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div className="relative aspect-video rounded-2xl overflow-hidden group">
                                    <img loading="lazy" decoding="async" src="/images/smart-glasses-pov.webp" alt="Video frame 1" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-10 border-l-white border-b-[6px] border-b-transparent ml-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="relative aspect-video rounded-2xl overflow-hidden group">
                                    <img loading="lazy" decoding="async" src="/images/smart-glasses-pov.webp" alt="Video frame 2" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-10 border-l-white border-b-[6px] border-b-transparent ml-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="hidden md:block relative aspect-video rounded-2xl overflow-hidden group">
                                    <img loading="lazy" decoding="async" src="/images/smart-glasses-pov.webp" alt="Video frame 3" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-10 border-l-white border-b-[6px] border-b-transparent ml-1" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Technical Specs & Accessories */}
                    <div className="md:col-span-3 bg-white rounded-3xl p-6 border border-zinc-200 shadow-sm">
                        <div className="p-3 bg-zinc-100 rounded-2xl text-zinc-900 w-fit mb-4">
                            <HardDrive size={24} />
                        </div>
                        <h4 className="text-lg font-bold mb-2">Memory Card Support</h4>
                        <p className="text-sm text-zinc-600 mb-4">Record without using your phone. Supports up to 128GB Micro-SD cards.</p>
                        <img loading="lazy" decoding="async" src="/images/smart-glasses-sd.webp" alt="SD Card Slot" className="rounded-xl w-full h-32 object-cover" />
                    </div>

                    <div className="md:col-span-3 bg-white rounded-3xl p-6 border border-zinc-200 shadow-sm">
                        <div className="p-3 bg-brand/10 rounded-2xl text-brand w-fit mb-4">
                            <Cpu size={24} />
                        </div>
                        <h4 className="text-lg font-bold mb-2">Technical Specifications</h4>
                        <ul className="text-sm text-zinc-600 space-y-2 mt-4">
                            <li className="flex justify-between"><span>Battery life:</span> <span className="font-semibold text-zinc-900">22 hours</span></li>
                            <li className="flex justify-between"><span>Resolution:</span> <span className="font-semibold text-zinc-900">1080p HD</span></li>
                            <li className="flex justify-between"><span>Materials:</span> <span className="font-semibold text-zinc-900">Genetic materials</span></li>
                        </ul>
                    </div>

                    <div className="md:col-span-3 bg-white rounded-3xl p-6 border border-zinc-200 shadow-sm">
                        <div className="p-3 bg-accent/10 rounded-2xl text-accent w-fit mb-4">
                            <Package size={24} />
                        </div>
                        <h4 className="text-lg font-bold mb-2">Accessories</h4>
                        <img loading="lazy" decoding="async" src="/images/smart-glasses-acc.webp" alt="Accessories kit" className="rounded-xl w-full h-32 object-cover" />
                    </div>
                    
                    <div className="md:col-span-3 bg-zinc-900 rounded-3xl p-6 text-white flex flex-col justify-center items-center text-center">
                        <h4 className="text-xl font-bold mb-2">Start Recording</h4>
                        <p className="text-zinc-400 text-sm mb-6">Capture the world from your perspective.</p>
                        <button className="btn-primary w-full">Order Now</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SmartGlasses;
