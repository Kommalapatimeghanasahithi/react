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
        Get Jokes
      </Button>
      <Typography>{fact.value}</Typography>
    </div>
  );
};

const APIKeys2 = () => {
  const [dog, setDog] = useState({});
  const getDog = async () => {
    try {
      const res = await fetch("https://dog.ceo/api/breeds/image/random");
      const data = await res.json();
      console.log(data);
      setDog(data);
      console.log(data);
    } catch (err) {
      console.error("Error fetching dog", err);
    }
  };
  return (
    <div>
      <Button variant="contained" onClick={getDog}>
        Get Dog
      </Button>
      <img src={dog.message} />
    </div>
  );
};

const APIKeys3 = () => {
  const [cat, setCat] = useState({});
  const getCat = async () => {
    try {
      const res = await fetch("https://catfact.ninja/fact");
      const data = await res.json();
      setCat(data);
      console.log(data);
    } catch (err) {
      console.error("Error fetching cat fact", err);
    }
  };
  return (
    <div>
      <Button variant="contained" onClick={getCat}>
        Get Cat Fact
      </Button>
      <Typography>{cat.fact}</Typography>
    </div>
  );
};

const APIKeys4 = () => {
  const [activity, setActivity] = useState({});
  const getActivity = async () => {
    try {
      const res = await fetch("https://www.boredapi.com/api/activity");
      const data = await res.json();
      setActivity(data);
      console.log(data);
    } catch (err) {
      console.error("Error fetching activity", err);
    }
  };
  return (
    <div>
      <Button variant="contained" onClick={getActivity}>
        Get Activity
      </Button>
      <Typography>{activity.activity}</Typography>
    </div>
  );
};

const APIKeys5 = () => {
  const [advice, setAdvice] = useState({});
  const getAdvice = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setAdvice(data.slip);
      console.log(data);
    } catch (err) {
      console.error("Error fetching advice", err);
    }
  };
  return (
    <div>
      <Button variant="contained" onClick={getAdvice}>
        Get Advice
      </Button>
      <Typography>{advice.advice}</Typography>
    </div>
  );
};

const APIKeys6 = () => {
  const [quote, setQuote] = useState({});
  const getQuote = async () => {
    try {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();
      setQuote(data);
      console.log(data);
    } catch (err) {
      console.error("Error fetching quote", err);
    }
  };
  return (
    <div>
      <Button variant="contained" onClick={getQuote}>
        Get Quote
      </Button>
      <Typography>{quote.}</Typography>
    </div>
  );
};

export { APIKeys1, APIKeys2, APIKeys3, APIKeys4, APIKeys5, APIKeys6 };
