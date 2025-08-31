import React, { useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setOutcome, setSearch, setYear } from "../../redux/matches/matchActions";
import { Box, Flex, Input, Select } from "@chakra-ui/react";
import { debounce } from "../../utils";

export default function MatchFilters() {
  const dispatch = useDispatch();
  const { footballMatches, filters } = useSelector((s) => s.matches);
  const years = useMemo(
    () => Array.from(new Set(footballMatches.map((m) => String(m.year || "")))).filter(Boolean).sort(),
    [footballMatches]
  );

  // Debounce search input to avoid re-rendering huge lists on every keypress
  const debounced = useRef(
    debounce((v) => dispatch(setSearch(v)), 400)
  ).current;

  return (
    <Box bg="white" rounded="md" shadow="sm" p={3}>
      <Flex gap={3} direction={{ base: "column", md: "row" }}>
        <Input
          placeholder="Search by team or competition or round..."
          defaultValue={filters.search}
          onChange={(e) => debounced(e.target.value)}
        />
        <Select
          value={filters.outcome}
          onChange={(e) => dispatch(setOutcome(e.target.value))}
        >
          <option value="all">All outcomes</option>
          <option value="team1">Team1 win</option>
          <option value="team2">Team2 win</option>
          <option value="draw">Draw</option>
        </Select>
        <Select
          placeholder="All years"
          value={filters.year}
          onChange={(e) => dispatch(setYear(e.target.value))}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </Select>
      </Flex>
    </Box>
  );
}
