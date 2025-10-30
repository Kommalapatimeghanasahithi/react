//  import userslist from "../jasondata/userslist";
// import "./userCard.css";
// const UserCard = () => {
//   const users = userslist();
//   return users.map((userData) => {
//     return (
//       <div className="book-card">
//         <img
//           className="cover"
//           src={userData.profileImage}
//           alt={userData.user.name}
//         />

import userslist from "../jasondata/userslist";

//         <div className="info">
//           <h2>{userData.user.name}</h2>
//           <h4 className="year">Age: {userData.age}</h4>
//           <h4>
//             <strong>Id:</strong> {userData.user.id}
//           </h4>

//           <div>
//             <span className="availability">{userData.status}</span>
//           </div>
//           <div className="genres">
//             <span className="label">posts:</span>
//             {userData.hobbies.map((hobbie, idx) => (
//               <span className="genre" key={idx}>
//                 {hobbie}
//               </span>
//             ))}
//           </div>
//           <div className="reviews">
//             <h4>Posts</h4>
//             {userData.posts.map((post, x) => (
//               <div className="review-row" key={post.postId}>
//                 <span className="comment">"{post.title}"</span>
//                 <span className="stars">⭐{post.likes}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   });
// };

// export default UserCard;
const UserCard = () => {
  const users = userslist();
  return (
    <div className="card-container">
      {users.map((userData) => (
        <div className="book-card" key={userData.user.id}>
          <img
            className="cover"
            src={userData.profileImage}
            alt={userData.user.name}
          />
          <div className="info">
            <h2>{userData.user.name}</h2>
            <h4 className="year">Age: {userData.age}</h4>
            <h4>
              <strong>Id:</strong> {userData.user.id}
            </h4>
            <div>
              <span className="availability">{userData.status}</span>
            </div>
            <div className="genres">
              <span className="label">posts:</span>
              {userData.hobbies.map((hobbie, idx) => (
                <span className="genre" key={idx}>
                  {hobbie}
                </span>
              ))}
            </div>
            <div className="reviews">
              <h4>Posts</h4>
              {userData.posts.map((post) => (
                <div className="review-row" key={post.postId}>
                  <span className="comment">"{post.title}"</span>
                  <span className="stars">⭐{post.likes}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default UserCard;
