import React, { useEffect } from 'react';
import { TeamCard } from '../components/team/TeamCard';
import { TEAM_DATA } from '../data/teamData';
import { TeamMember } from '../types';
import { Sparkles, GraduationCap, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useBookingModal } from '../context/BookingContext';
import { Button } from '../components/common/Button';

export const TeamPage: React.FC = () => {
  const { openBooking } = useBookingModal();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Master Stylists & Artists | NOIRÉ STUDIO Jhansi";
  }, []);

  return (
    <div className="py-12 sm:py-16 lg:py-24 bg-noir-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <GraduationCap className="w-4 h-4 text-gold-400" />
            <span>International Pedigree</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory-50 font-normal tracking-tight mb-4">
            The Masters of <br />
            <span className="text-gold-gradient italic">Craft & Precision</span>
          </h1>

          <p className="text-base sm:text-lg text-ivory-300/90 font-light leading-relaxed">
            Our creative team holds certifications from Toni&Guy Singapore, MAC Pro, Vidal Sassoon, and CIDESCO Zurich. Every consultation begins with architectural facial analysis and hair strand diagnostics.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {TEAM_DATA.map((member: TeamMember) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>

        {/* Credentials & Standards Banner */}
        <div className="bg-noir-900 border border-gold-500/30 rounded-3xl p-8 sm:p-12 mb-12 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold block mb-2">
              The Noiré Standard
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50">
              Why Our Stylists Deliver Superior Results
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-noir-850 border border-noir-750 space-y-3">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg text-ivory-50">Quarterly Global Masterclasses</h4>
              <p className="text-xs sm:text-sm text-ivory-300/80 font-light leading-relaxed">
                Our artists train quarterly on seasonal Paris and Milan trends, newest balayage foil techniques, and advanced airbrush formulations.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-noir-850 border border-noir-750 space-y-3">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg text-ivory-50">1-on-1 Dedicated Attention</h4>
              <p className="text-xs sm:text-sm text-ivory-300/80 font-light leading-relaxed">
                We never double-book appointments. Your senior stylist remains dedicated to your consultation, treatment, and blowout from start to finish.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-noir-850 border border-noir-750 space-y-3">
              <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg text-ivory-50">Zero Chemical Dilution</h4>
              <p className="text-xs sm:text-sm text-ivory-300/80 font-light leading-relaxed">
                All color formulas, hair botox creams, and facial serums are mixed in front of clients using authentic factory-sealed luxury vials.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button
              variant="gold"
              size="lg"
              onClick={() => openBooking()}
              icon={<Sparkles className="w-4 h-4" />}
            >
              Book With A Senior Master
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
