import React from 'react';
import { Box, Heading, Text, VStack, HStack } from '@chakra-ui/react';
import { WrappedStats } from '../../../types/wrapped';

interface EventMixSlideProps {
  eventCountsByType: WrappedStats['eventCountsByType'];
}

const EventMixSlide = ({
  eventCountsByType
}: EventMixSlideProps): React.ReactElement => {
  const eventCategories = [
    { label: 'Corporate', count: eventCountsByType.corporate },
    { label: 'Social', count: eventCountsByType.social },
    { label: 'Outreach', count: eventCountsByType.outreach },
    { label: 'Mentoring', count: eventCountsByType.mentoring },
    { label: 'Explorations', count: eventCountsByType.explorations },
    { label: 'GMs', count: eventCountsByType.generalMeeting }
  ];

  return (
    <Box minHeight="60vh" bg="purple.50" borderRadius="xl" padding={8}>
      <VStack spacing={6}>
        <Heading size="xl" color="purple.700">
          Your WCS Event Mix
        </Heading>

        <Text color="gray.600">
          Here&apos;s a breakdown of the events you attended!
        </Text>

        {eventCategories.map((category) => (
          <HStack
            key={category.label}
            justify="space-between"
            width="100%"
            maxWidth="400px"
            bg="white"
            padding={4}
            borderRadius="lg"
          >
            <Text fontWeight="medium">{category.label}</Text>
            <Text fontWeight="bold" color="purple.600">
              {category.count}
            </Text>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
};

export default EventMixSlide;
