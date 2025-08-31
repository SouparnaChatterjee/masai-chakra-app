import React from "react";
import { Box, Flex, Heading } from "@chakra-ui/react";

export default function Navbar() {
  return (
    <Box as="header" bg="gray.800" color="white" rounded="md" px={4} py={3}>
      <Flex align="center" justify="center">
        <Heading size="md">⚽ Football Matches (Redux + Chakra)</Heading>
      </Flex>
    </Box>
  );
}
