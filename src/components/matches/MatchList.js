import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMatches } from "../../redux/matches/matchActions";
import {
  Box,
  SimpleGrid,
  Skeleton,
  Text,
  Button,
  VStack,
} from "@chakra-ui/react";
import MatchItem from "./MatchItem";

export default function MatchList() {
  const dispatch = useDispatch();
  const { isLoading, isError, footballMatches, filters } = useSelector(
    (s) => s.matches
  );
  const [visible, setVisible] = useState(24); // client-side pagination for UX

  useEffect(() => {
    if (!footballMatches.length) dispatch(getMatches());
  }, [dispatch, footballMatches.length]);

  // Filter + search using memoization for performance
  const filtered = useMemo(() => {
    const q = (filters.search || "").toLowerCase();
    return footballMatches.filter((m) => {
      const searchHit =
        !q ||
        m.team1.toLowerCase().includes(q) ||
        m.team2.toLowerCase().includes(q) ||
        String(m.competition || "").toLowerCase().includes(q) ||
        String(m.round || "").toLowerCase().includes(q);

      const yearOk = !filters.year || String(m.year) === String(filters.year);

      const outcomeOk =
        filters.outcome === "all" ? true : m.outcome === filters.outcome;

      return searchHit && yearOk && outcomeOk;
    });
  }, [footballMatches, filters]);

  // Reset visible when filters change
  useEffect(() => {
    setVisible(24);
  }, [filters]);

  if (isLoading) {
    return (
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
        {Array.from({ length: 9 }).map((_, i) => (
          <Skeleton key={i} height="120px" rounded="md" />
        ))}
      </SimpleGrid>
    );
  }

  if (isError) {
    return (
      <Box bg="red.50" border="1px solid #fecaca" color="red.700" p={3} rounded="md">
        Failed to load matches. Please try again.
      </Box>
    );
  }

  if (!filtered.length) {
    return <Text>No matches found for current filters.</Text>;
  }

  const slice = filtered.slice(0, visible);

  return (
    <VStack align="stretch" spacing={4}>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3 }} spacing={4}>
        {slice.map((m) => (
          <MatchItem key={m.id} match={m} />
        ))}
      </SimpleGrid>

      {visible < filtered.length && (
        <Button width="fit-content" alignSelf="center" onClick={() => setVisible((v) => v + 24)}>
          Load more
        </Button>
      )}
    </VStack>
  );
}
