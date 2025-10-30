import { Button, Typography } from "@mui/material";
import { useState } from "react";

const APIKeys = () => {
  const [advice, setAdvice] = useState("");

  const getAdvice = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      
      const data = await res.json();
      console.log(data.slip.advice);
      console.log(data);
    } catch (err) {
      console.error("Error fetching advice:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 20 }}>
      <Button variant="contained" onClick={getAdvice}>
        Get Advice
      </Button>
      {advice && (
        <Typography variant="h6" style={{ marginTop: 15 }}>
          {advice}
        </Typography>
      )}
    </div>
  );
};

export default APIKeys;
