import "./profileCard.css";

const ProfileCard = () => {
  const userData = {
    user: { id: 1, name: "Charlie" },
    hobbies: ["Cricket", "hiking", "painting"],
    status: "active",
    age: 25,
    profileImage: "https://reqres.in/img/faces/7-image.jpg",
    posts: [
      { postId: 101, title: "My First Hike", likes: 120 },
      { postId: 102, title: "Watercolor Tips", likes: 89 },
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
        <h1 className="name">{userData.user.name}</h1>
        <p className="age">Age: {userData.age}</p>

        <p className="status">
          Status:
          <span className="status-badge">{userData.status}</span>
        </p>

        <div className="hobbies">
          <p>Hobbies:</p>
          {userData.hobbies.map((hobby, index) => (
            <span className="hobby" key={index}>
              {hobby}
            </span>
          ))}
        </div>

        <h4>Posts</h4>
        <div className="posts">
          {userData.posts.map((post) => (
            <div className="post" key={post.postId}>
              <span className="post-title">{post.title}</span>
              <span className="likes">❤️ {post.likes}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
