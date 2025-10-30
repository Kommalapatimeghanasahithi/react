const FruitArrayComp = () => {
  const fruits = ["Apple", "Banana", "Cherry"];
  const prices = [50, 30, 60];
  const fruitInfo = [
    { name: "Mango", color: "Yellow" },
    { name: "Grapes", color: "Green" },
    { name: "Orange", color: "Orange" },
  ];

  const comboArray = [
    ["Juice", "Shake", "Smoothie"],
    ["Salad", "Pie", "Jam"],
  ];

  return (
    <>
      <h1>{fruits[0]}</h1>
      <h1>{prices[2]}</h1>
      <h1>{fruitInfo[1].name}</h1>
      <h1>{comboArray[1][1]}</h1>
      <h1>{comboArray[0][2]}</h1>
      
    </>
  );
};

export default FruitArrayComp;
