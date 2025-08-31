import React from "react";
import { Container, VStack } from "@chakra-ui/react";
import Navbar from "./components/layout/Navbar";
import MatchFilters from "./components/matches/MatchFilters";
import MatchList from "./components/matches/MatchList";
import Favorites from "./components/matches/Favorites";

export default function App() {
  return (
    <Container maxW="container.xl" py={4}>
      <VStack spacing={4} align="stretch">
        <Navbar />
        <MatchFilters />
        <MatchList />
        <Favorites />
      </VStack>
    </Container>
  );
}
