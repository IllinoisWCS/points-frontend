import React, { useState } from 'react';
import { Box, Heading } from '@chakra-ui/react';

import mockWrappedStats from '../../mocks/mockWrappedStats.json';
import { WrappedStats } from '../../types/wrapped';

import SlideContainer from '../../components/Wrapped/SlideContainer';
import IntroSlide from '../../components/Wrapped/slides/IntroSlide';
import EventMixSlide from '../../components/Wrapped/slides/EventMixSlide';
import StatsSlide from '../../components/Wrapped/slides/StatsSlide';
import BadgeSlide from '../../components/Wrapped/slides/BadgeSlide';

const Wrapped = (): React.ReactElement => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const stats = mockWrappedStats as WrappedStats;

  const slides = [
    <IntroSlide
      key="intro"
      displayName={stats.displayName}
      periodLabel={stats.period.label}
    />,
    <EventMixSlide
      key="event-mix"
      eventCountsByType={stats.eventCountsByType}
    />,
    <StatsSlide key="stats" stats={stats} />,
    <BadgeSlide
      key="badge"
      featuredBadge={stats.featuredBadge}
      badgesEarned={stats.badgesEarned}
    />
  ];

  const handlePrevious = (): void => {
    setCurrentSlide((previous) => Math.max(previous - 1, 0));
  };

  const handleNext = (): void => {
    setCurrentSlide((previous) => Math.min(previous + 1, slides.length - 1));
  };

  return (
    <Box padding={6}>
      <Heading size="lg" textAlign="center" mb={6}>
        WCS Wrapped
      </Heading>

      <SlideContainer
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
      >
        {slides[currentSlide]}
      </SlideContainer>
    </Box>
  );
};

export default Wrapped;
