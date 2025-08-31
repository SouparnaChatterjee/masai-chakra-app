import React from "react";
import {
  Box,
  Flex,
  Text,
  Badge,
  IconButton,
  HStack,
  Tooltip,
} from "@chakra-ui/react";
import { StarIcon } from "@chakra-ui/icons";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../redux/matches/matchActions";

export default function MatchItem({ match }) {
  const dispatch = useDispatch();
  const favorites = useSelector((s) => s.matches.favorites);
  const isFav = favorites.includes(match.id);

  const winnerText =
    match.outcome === "draw"
      ? "Draw"
      : match.outcome === "team1"
      ? match.team1
      : match.team2;

  return (
    <Box borderWidth="1px" rounded="md" p={3} bg="white" shadow="sm">
      <Flex align="center" justify="space-between">
        <Box>
          <Text fontWeight="bold">
            {match.team1} vs {match.team2}
          </Text>
          <HStack spacing={2} mt={1} wrap="wrap">
            <Badge colorScheme="purple">{match.competition || "Competition"}</Badge>
            <Badge colorScheme="gray">{match.round || "Round"}</Badge>
            <Badge colorScheme="blue">{match.year || "Year"}</Badge>
          </HStack>
          <HStack mt={2} spacing={3}>
            <Badge colorScheme="green">Score: {match.team1Goals} - {match.team2Goals}</Badge>
            <Badge colorScheme={winnerText === "Draw" ? "yellow" : "teal"}>Outcome: {winnerText}</Badge>
          </HStack>
        </Box>

        <Tooltip label={isFav ? "Remove favorite" : "Add favorite"}>
          <IconButton
            aria-label="toggle favorite"
            icon={<StarIcon />}
            colorScheme={isFav ? "yellow" : "gray"}
            variant={isFav ? "solid" : "outline"}
            onClick={() => dispatch(toggleFavorite(match.id))}
          />
        </Tooltip>
      </Flex>
    </Box>
  );
}
