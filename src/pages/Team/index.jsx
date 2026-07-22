import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ArrowUpRight, Terminal, Code, Briefcase, Cpu, PenTool, User } from 'lucide-react';
import { Linkedin, Github } from '../../components/ui/BrandIcons';
import PageWrapper from '../../components/layout/PageWrapper';
import { teamData } from '../../data/teamData';

const Team = () => {
  const navigate = useNavigate();
  // Sort or filter team members by their role grouping
  const founders = teamData.filter(member => member.role === 'Founder');
  const ceo = teamData.filter(member => member.role === 'CEO');
  const coreMembers = teamData.filter(member => member.role === 'Core');

  const renderTeamAvatar = (member) => {
    let IconComponent = User;
    if (member.id === 'sayan-barman') IconComponent = Terminal;
    else if (member.id === 'sougata-kundu') IconComponent = Code;
    else if (member.id === 'pritam-sarkar') IconComponent = Briefcase;
    else if (member.id === 'soham-mangal') IconComponent = Cpu;
    else if (member.id === 'sagnik-bera') IconComponent = PenTool;

    return (
      <div className={`w-32 h-32 md:w-36 md:h-36 shrink-0 rounded-2xl bg-gradient-to-tr ${member.gradient} flex flex-col items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-300 relative overflow-hidden`}>
        {/* Abstract background grids */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:10px_10px]"></div>
        
        {/* Soft glowing core */}
        <div className="absolute w-16 h-16 rounded-full bg-white/20 filter blur-xl animate-pulse"></div>
        
        {/* Role Icon */}
        <div className="relative z-10 p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-inner mb-2">
          <IconComponent size={28} className="text-white drop-shadow-md" />
        </div>
        
        {/* Member initials */}
        <span className="relative z-10 text-xs font-heading font-extrabold uppercase tracking-widest text-white/90 bg-black/25 px-2.5 py-0.5 rounded-full border border-white/5">
          {member.initials}
        </span>
      </div>
    );
  };

  return (
    <PageWrapper>
      {/* Hero Banner */}
      <section className="px-6 md:px-12 py-16 text-center max-w-4xl mx-auto">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          Our Team
        </span>
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slateText mt-6 tracking-tight leading-tight">
          The Minds Behind ISOTOPE
        </h1>
        <p className="mt-6 text-lg text-slateSecondary font-light leading-relaxed max-w-2xl mx-auto">
          We are a team of product architects, system developers, and design engineers focused on crafting high-performance digital systems.
        </p>
      </section>

      {/* Roster Sections */}
      <section className="px-6 md:px-12 py-8 max-w-7xl mx-auto mb-24 flex flex-col gap-20">
        
        {/* Founders */}
        <div>
          <div className="flex items-center gap-3 mb-10 border-b border-slate-100 pb-4">
            <Users className="text-primary" size={20} />
            <h2 className="font-heading font-bold text-xl text-slateText uppercase tracking-wider">
              Founders
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {founders.map((member) => (
              <div 
                key={member.id}
                className="group glass-card-premium rounded-24 p-8 flex flex-col md:flex-row gap-8 items-start"
              >
                {/* Photo Placeholder Gradient */}
                {renderTeamAvatar(member)}

                {/* Member Info */}
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slateText flex items-center gap-1.5 group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-xs text-primary font-semibold tracking-wider uppercase block mt-1">
                      {member.position}
                    </span>
                    <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>

                  {/* Social Handles */}
                  <div className="flex gap-3 mt-6">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300 text-slateSecondary"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin size={16} />
                    </a>
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300 text-slateSecondary"
                        aria-label={`${member.name} GitHub`}
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CEO */}
        {ceo.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-10 border-b border-slate-100 pb-4">
              <Users className="text-primary" size={20} />
              <h2 className="font-heading font-bold text-xl text-slateText uppercase tracking-wider">
                Leadership
              </h2>
            </div>
            <div className="max-w-2xl">
              {ceo.map((member) => (
                <div 
                  key={member.id}
                  className="group glass-card-premium rounded-24 p-8 flex flex-col md:flex-row gap-8 items-start"
                >
                  {renderTeamAvatar(member)}
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="font-heading font-bold text-lg text-slateText group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                      <span className="text-xs text-primary font-semibold tracking-wider uppercase block mt-1">
                        {member.position}
                      </span>
                      <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                    <div className="flex gap-3 mt-6">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300 text-slateSecondary"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <Linkedin size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Core Members */}
        <div>
          <div className="flex items-center gap-3 mb-10 border-b border-slate-100 pb-4">
            <Users className="text-primary" size={20} />
            <h2 className="font-heading font-bold text-xl text-slateText uppercase tracking-wider">
              Core Roster
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreMembers.map((member) => (
              <div 
                key={member.id}
                className="group glass-card-premium rounded-24 p-8 flex flex-col md:flex-row gap-8 items-start"
              >
                {renderTeamAvatar(member)}
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slateText group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <span className="text-xs text-primary font-semibold tracking-wider uppercase block mt-1">
                      {member.position}
                    </span>
                    <p className="text-slateSecondary text-sm mt-3 font-light leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300 text-slateSecondary"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin size={16} />
                    </a>
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-slate-50 rounded-xl hover:bg-primary/10 hover:text-primary transition-all duration-300 text-slateSecondary"
                        aria-label={`${member.name} GitHub`}
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-primary to-accent rounded-24 p-12 md:p-20 text-white text-center relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight">
              Work directly with our team
            </h2>
            <p className="mt-4 text-white/80 font-light text-sm md:text-base">
              No account managers or sales reps. Speak directly with the engineers coding your solution.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2 px-8 py-4 bg-white text-primary font-sans font-semibold rounded-full hover:bg-slate-50 transition-colors duration-300 mt-8 shadow-lg active:scale-95 text-sm"
            >
              Start Project Conversation <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Team;
