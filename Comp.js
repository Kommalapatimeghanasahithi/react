const ArrayComp = () => {
  const userData = [
    {
      id: 1,
      email: "saitama@hero.com",
      first_name: "Saitama",
      last_name: "Caped Baldy",
    },
    {
      id: 2,
      email: "genos@hero.com",
      first_name: "Genos",
      last_name: "Cyborg",
    },
    {
      id: 3,
      email: "mumenrider@hero.com",
      first_name: "Mumen",
      last_name: "Rider",
    },
    {
      id: 4,
      email: "king@hero.com",
      first_name: "King",
      last_name: "The Strongest",
    },
  ];

  return (
    <>
      {userData
        .filter((x) => x.id > 2)
        .map((x, index) => {
          return (
            <div style={{ border: "2px solid black", margin: "10px", padding: "10px" }}>
              <h1>{userData[index + 2].id}</h1>
              <h1>{userData[index + 2].first_name}</h1>
              <h1>{userData[index + 2].email}</h1>
            </div>
          );
        })}
    </>
  );
};

export default ArrayComp;
