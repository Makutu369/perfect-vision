import React from 'react';
import { MapPin, Clock, Facebook, Youtube } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

const TopBar: React.FC = () => {
    return (
        <div className="bg-slate-900 text-white py-3 text-[10px] hidden md:block border-b border-brand-red">
            <div className="container flex justify-between items-center">
                <div className="flex items-center space-x-12">
                    <div className="flex items-center space-x-2">
                        <MapPin size={12} className="text-brand-red" />
                        <span className="font-black tracking-[0.2em] uppercase">{COMPANY_INFO.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Clock size={12} className="text-brand-red" />
                        <span className="font-black tracking-[0.2em] uppercase">{COMPANY_INFO.hours.weekdays} | {COMPANY_INFO.hours.weekends}</span>
                    </div>
                </div>

                <div className="flex items-center space-x-6">
                    <a href="#" className="hover:text-brand-red transition-all"><Facebook size={14} strokeWidth={3} /></a>
                    <a href="#" className="hover:text-brand-red transition-all"><Youtube size={14} strokeWidth={3} /></a>
                </div>
            </div>
        </div>
    );
};

export default TopBar;