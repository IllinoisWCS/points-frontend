import React from 'react';
import { Box, Heading, Text, VStack, Image } from '@chakra-ui/react';
import { WrappedStats } from '../../../types/wrapped';
import { badgeImageMap } from '../../../utils/badgeImageMap';

interface BadgeSlideProps {
  featuredBadge: WrappedStats['featuredBadge'];
  badgesEarned: number;
}

const BadgeSlide = ({
  featuredBadge,
  badgesEarned
}: BadgeSlideProps): React.ReactElement => {
  return (
    <Box
      minHeight="60vh"
      bg="purple.50"
      borderRadius="xl"
      padding={8}
      textAlign="center"
    >
      <VStack spacing={6}>
        <Heading size="xl" color="purple.700">
          Your WCS Achievements
        </Heading>

        <Heading size="2xl">{badgesEarned}</Heading>
        <Text color="gray.600">Total badges earned</Text>

        {featuredBadge ? (
          <>
            <Image
              src={badgeImageMap[featuredBadge.image]}
              alt={featuredBadge.name}
              maxWidth="140px"
              maxHeight="140px"
              objectFit="contain"
            />

            <Heading size="lg">{featuredBadge.name}</Heading>

            <Text>{featuredBadge.description}</Text>

            {featuredBadge.tier && (
              <Text color="purple.600">Tier {featuredBadge.tier}</Text>
            )}
          </>
        ) : (
          <Text color="gray.600">
            Keep participating in WCS events to earn badges!
          </Text>
        )}
      </VStack>
    </Box>
  );
};

export default BadgeSlide;
