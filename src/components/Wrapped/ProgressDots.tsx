import React from 'react';
import { HStack, Circle } from '@chakra-ui/react';

interface ProgressDotsProps {
  totalSlides: number;
  currentSlide: number;
}

const ProgressDots = ({
  totalSlides,
  currentSlide
}: ProgressDotsProps): React.ReactElement => {
  return (
    <HStack spacing={2} justify="center">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <Circle
          key={index}
          size="8px"
          bg={index === currentSlide ? 'purple.500' : 'gray.300'}
        />
      ))}
    </HStack>
  );
};

export default ProgressDots;
