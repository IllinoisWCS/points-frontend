import React from 'react';
import { Box, VStack } from '@chakra-ui/react';
import ProgressDots from './ProgressDots';
import NavButtons from './NavButtons';

interface SlideContainerProps {
  children: React.ReactNode;
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
}

const SlideContainer = ({
  children,
  currentSlide,
  totalSlides,
  onPrevious,
  onNext
}: SlideContainerProps): React.ReactElement => {
  return (
    <VStack spacing={6} width="100%" minHeight="80vh">
      <ProgressDots currentSlide={currentSlide} totalSlides={totalSlides} />

      <Box width="100%" flex="1">
        {children}
      </Box>

      <NavButtons
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrevious={onPrevious}
        onNext={onNext}
      />
    </VStack>
  );
};

export default SlideContainer;
