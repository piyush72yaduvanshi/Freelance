import React from 'react';
import { Star, Award, Calendar, Sparkles } from 'lucide-react';
import { TeamMember } from '../../types';
import { useBookingModal } from '../../context/BookingContext';
import { Button } from '../common/Button';

interface TeamCardProps {
  member: TeamMember;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  const { openBooking } = useBookingModal();

  return (
    <div className="group bg-noir-900 border border-noir-800 hover:border-gold-500/40 rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between">
      {/* Image & Badges */}
      <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-noir-950">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-noir-900/30 to-transparent" />

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded bg-noir-950/85 backdrop-blur-md border border-gold-500/40 text-gold-300 text-xs font-semibold">
          <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
          <span>{member.rating}</span>
        </div>

        {/* Experience Chip */}
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded bg-noir-950/90 backdrop-blur-md border border-noir-700 text-[11px] font-medium text-gold-300">
          {member.experience}
        </div>
      </div>

      {/* Info Content */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif text-2xl text-ivory-50 group-hover:text-gold-200 transition-colors">
            {member.name}
          </h3>
          <p className="text-xs uppercase font-semibold tracking-wider text-gold-400 mt-0.5">
            {member.role}
          </p>

          <p className="text-xs sm:text-sm text-ivory-300/80 font-light mt-3 leading-relaxed">
            {member.bio}
          </p>

          {/* Specialty */}
          <div className="mt-4 pt-3 border-t border-noir-800">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-ivory-400 block mb-1">
              Core Specialty:
            </span>
            <p className="text-xs font-medium text-ivory-200">
              {member.specialty}
            </p>
          </div>

          {/* Certifications */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {member.certifications.map((cert, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-noir-850 border border-noir-750 text-[10px] text-ivory-300"
              >
                <Award className="w-3 h-3 text-gold-400" />
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-noir-800">
          <Button
            variant="secondary"
            fullWidth
            size="sm"
            onClick={() => openBooking('', member.name)}
            icon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Book With {member.name.split(' ')[0]}
          </Button>

          <p className="text-[10px] text-ivory-400 text-center mt-2 flex items-center justify-center gap-1">
            <Calendar className="w-3 h-3 text-gold-400" />
            <span>Available: {member.availableDays}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
