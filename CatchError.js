import { Button, Card, CardContent, Typography } from "@mui/material";
import { useState } from "react";

const CatchError = () => {
  const [useData, setUseData] = useState([]);

  const getProduct = async () => {
    try {
      const response = await fetch("https://v2.jokeapi.dev/joke/Any?amount=5");
      const data = await response.json();
      console.log("Fetched Response data:", data);

      setUseData(data.jokes);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  console.log("useData", useData);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: 15,
      }}
    >
      <Button
        variant="outlined"
        onClick={getProduct}
        style={{ marginBottom: 20 }}
      >
        Fetch Jokes
      </Button>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          justifyContent: "center",
        }}
      >
        {useData.map((item, index) => (
          <Card key={index} sx={{ width: 300, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="body1">
                {item.joke ? item.joke : `${item.setup} - ${item.delivery}`}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CatchError;
