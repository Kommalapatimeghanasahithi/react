const ArrayComp = () => {
  const userData = [
    {
      id: 101,
      email: "luffy@onepiece.com",
      first_name: "Monkey D.",
      last_name: "Luffy",
      avatar: "https://reqres.in/img/faces/1-image.jpg",
    },
    {
      id: 102,
      email: "zoro@onepiece.com",
      first_name: "Roronoa",
      last_name: "Zoro",
      avatar: "https://reqres.in/img/faces/2-image.jpg",
    },
  ];

  return (
    <>
      {userData.map((x, index) => {
        return (
          <div
            style={{
              border: "2px solid green",
              padding: "10px",
              margin: "10px",
            }}
          >
            <h1>{userData[index].id}</h1>
            <h1>{userData[index].first_name}</h1>
            <h1>{userData[index].email}</h1>

            <img src={userData[index].avatar} />
          </div>
        );
      })}
    </>
  );
};

export default ArrayComp;
