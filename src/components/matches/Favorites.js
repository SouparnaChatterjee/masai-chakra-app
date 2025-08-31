import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { Box, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import MatchItem from "./MatchItem";

export default function Favorites() {
  const { favorites, footballMatches } = useSelector((s) => s.matches);

  const favMatches = useMemo(
    () => footballMatches.filter((m) => favorites.includes(m.id)),
    [favorites, footballMatches]
  );

  return (
    <Box bg="white" rounded="md" shadow="sm" p={3}>
      <Heading as="h3" size="md" mb={3}>
        ⭐ Favorites
      </Heading>
      {favMatches.length === 0 ? (
        <Text color="gray.500">No favorites yet. Add some matches!</Text>
      ) : (
        <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
          {favMatches.map((m) => (
            <MatchItem key={m.id} match={m} />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}
