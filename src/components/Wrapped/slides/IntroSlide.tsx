import React from 'react';
import { Box, Heading, Text, VStack } from '@chakra-ui/react';

interface IntroSlideProps {
  displayName: string;
  periodLabel: string;
}

const IntroSlide = ({
  displayName,
  periodLabel
}: IntroSlideProps): React.ReactElement => {
  return (
    <Box
      minHeight="60vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      bg="purple.50"
      borderRadius="xl"
      padding={8}
    >
      <VStack spacing={6}>
        <Heading size="2xl" color="purple.700">
          Your WCS Year, Wrapped
        </Heading>

        <Heading size="xl">{displayName}</Heading>

        <Text fontSize="xl" color="gray.600">
          {periodLabel}
        </Text>
      </VStack>
    </Box>
  );
};

export default IntroSlide;
