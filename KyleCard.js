import "./kyleCard.css";

const KyleCard = () => {
  const userData = {
    user: { id: 11, name: "Kyle" },
    hobbies: ["coding", "cycling", "video games"],
    status: "active",
    age: 27,
    profileImage: "https://reqres.in/img/faces/11-image.jpg",
    posts: [
      { postId: 121, title: "My VSCode Setup", likes: 203 },
      { postId: 122, title: "Game Reviews Weekly", likes: 152 },
    ],
  };

  return (
    <div className="card">
      <img
        className="image"
        src={userData.profileImage}
        alt={userData.user.name}
      />
      <div className="content">
        <h1>{userData.user.name}</h1>
        <h4>Age: {userData.age}</h4>
        <h4>
          Status:
          <span className="status">{userData.status}</span>
        </h4>

        <h4>
          Hobbies:
          {userData.hobbies.map((item, x) => {
            return <span className="hobby">{userData.hobbies[x]}</span>;
          })}
        </h4>
        <h4>Posts</h4>
        {userData.posts.map((item, x) => {
          return (
            <div className="post">
              <span>{userData.posts[x].title}</span>&nbsp;
              <span>{userData.posts[x].likes} likes</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KyleCard;
