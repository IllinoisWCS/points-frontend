import React from 'react';
import { HStack, Button } from '@chakra-ui/react';

interface NavButtonsProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
}

const NavButtons = ({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext
}: NavButtonsProps): React.ReactElement => {
  return (
    <HStack justify="center" spacing={4}>
      <Button
        onClick={onPrevious}
        isDisabled={currentSlide === 0}
        variant="outline"
      >
        Previous
      </Button>
      <Button
        onClick={onNext}
        isDisabled={currentSlide === totalSlides - 1}
        colorScheme="purple"
      >
        Next
      </Button>
    </HStack>
  );
};

export default NavButtons;
