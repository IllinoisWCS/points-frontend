import React from 'react';
import { Box, Heading, Text, VStack, HStack } from '@chakra-ui/react';
import { WrappedStats } from '../../../types/wrapped';

interface StatsSlideProps {
  stats: WrappedStats;
}

const StatsSlide = ({ stats }: StatsSlideProps): React.ReactElement => {
  const busiestMonth = stats.busiestMonth
    ? new Date(`${stats.busiestMonth.month}-02T12:00:00`).toLocaleDateString(
        'en-US',
        { month: 'long', year: 'numeric' }
      )
    : 'No events attended';

  return (
    <Box minHeight="60vh" bg="purple.50" borderRadius="xl" padding={8}>
      <VStack spacing={6}>
        <Heading size="xl" color="purple.700">
          Your WCS Year in Numbers
        </Heading>

        <HStack spacing={8} justify="center" wrap="wrap">
          <Box textAlign="center">
            <Heading size="2xl">{stats.totalEvents}</Heading>
            <Text>Events attended</Text>
          </Box>

          <Box textAlign="center">
            <Heading size="2xl">{stats.totalHours}</Heading>
            <Text>Hours at WCS</Text>
          </Box>

          <Box textAlign="center">
            <Heading size="2xl">{stats.totalPoints}</Heading>
            <Text>Points earned</Text>
          </Box>
        </HStack>

        <Box textAlign="center">
          <Text color="gray.600">Your most attended category</Text>
          <Heading size="lg">
            {stats.mostAttendedType
              ? stats.mostAttendedType.type
              : 'No events attended'}
          </Heading>
          {stats.mostAttendedType && (
            <Text>{stats.mostAttendedType.count} events</Text>
          )}
        </Box>

        <Box textAlign="center">
          <Text color="gray.600">Your busiest month</Text>
          <Heading size="lg">{busiestMonth}</Heading>
        </Box>
      </VStack>
    </Box>
  );
};

export default StatsSlide;
