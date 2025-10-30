import { Button, Typography } from "@mui/material";
import { useState } from "react";
const APIKeys1 = () => {
  const [fact, setFact] = useState({});
  const getFact = async () => {
    try {
      const res = await fetch("https://api.chucknorris.io/jokes/random");
      const jokes = await res.json();
      setFact(jokes);
      console.log(jokes);
    } catch (err) {
      console.error("Error fetching fact", err);
    }
  };
  return (
    <div>
      <Button variant="contained" onClick={getFact}>
        {" "}
        Get Jokes
      </Button>

      <Typography>{fact.value}</Typography>
    </div>
  );
};
export default APIKeys1;
