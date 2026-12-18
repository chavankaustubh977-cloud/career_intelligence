import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { CareerExplorationSection } from '../components/landing/CareerExplorationSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { SkillGapSection } from '../components/landing/SkillGapSection';
import { RoadmapPreviewSection } from '../components/landing/RoadmapPreviewSection';
import { GuidanceAndOutcomesSection } from '../components/landing/GuidanceAndOutcomesSection';

export const LandingPage: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <CareerExplorationSection />
      <HowItWorksSection />
      <SkillGapSection />
      <RoadmapPreviewSection />
      <GuidanceAndOutcomesSection />
    </div>
  );
};
