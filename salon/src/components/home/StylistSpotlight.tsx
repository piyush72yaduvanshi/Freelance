import React from 'react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../common/SectionHeading';
import { TeamCard } from '../team/TeamCard';
import { TEAM_DATA } from '../../data/teamData';
import { ArrowRight } from 'lucide-react';
import { Button } from '../common/Button';

export const StylistSpotlight: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-noir-900/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Masters"
          title="Meet Our Senior Stylists & Artists"
          subtitle="Trained in Mumbai, Singapore, and Zurich. Bringing international runway hair architecture and award-winning bridal techniques to Jhansi."
        />

        {/* 3 Featured Masters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-12">
          {TEAM_DATA.slice(0, 3).map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/team">
            <Button
              variant="outline"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Meet The Full Atelier Team & Credentials
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
