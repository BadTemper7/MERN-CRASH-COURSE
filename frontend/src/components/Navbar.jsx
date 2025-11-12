import { Container, Flex, HStack, Button, Text } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";
import { CiSquarePlus } from "react-icons/ci";
import { MdLightMode, MdNightlight } from "react-icons/md";
import { useColorMode, useColorModeValue } from "./ui/color-mode";
import { FaCartShopping } from "react-icons/fa6";
const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Container maxW={"1140px"} px={4}>
      <Flex
        h={16}
        alignItems={"center"}
        justifyContent={"space-between"}
        flexDir={{
          base: "column",
          sm: "row",
        }}
      >
        <Text
          fontSize={{ base: "22", sm: "28" }}
          fontWeight={"bold"}
          textTransform={"uppercase"}
          textAlign={"center"}
          bgGradient={"linear(to-r, cyan.400, blue.500)"}
          //   bgClip={"text"}
        >
          <Link to={"/"}>
            <span>Product Store</span>
            <FaCartShopping />
          </Link>
        </Text>
        <HStack>
          <Link to={"/create"}>
            <Button>
              <CiSquarePlus />
            </Button>
          </Link>
          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? (
              <MdLightMode size="20" />
            ) : (
              <MdNightlight size="20" />
            )}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
