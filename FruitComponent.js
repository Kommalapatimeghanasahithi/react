import { useState } from "react";
import { Box, TextField, Typography } from "@mui/material";

const FlowerComponent = () => {
  const [flower, setFlower] = useState("");
  const food = `My favourite food is ${flower}`;
  return (
    <Box sx={{ margin: "20px" }}>
      <TextField
        type="text"
        label="Favourite Flower"
        onChange={(e) => setFlower(e.target.value)}
      />
      <Typography variant="h6">My Favourite flower is {flower}</Typography>
      <Typography variant="h6">{food}</Typography>
    </Box>
  );
};
export default FlowerComponent;
