const ArtistCard = () => {
  const artistData = {
    artist: { id: 2, name: "Luna Sky" },
    genres: ["Pop", "Synthwave", "Indie", "Pop", "Synthwave", "Indie"],
    status: "on tour",
    age: 27,
    profileImage: "https://reqres.in/img/faces/8-image.jpg",
    albums: [
      { albumId: 201, title: "Midnight Drive", sales: "2M+" },
      { albumId: 202, title: "Neon Horizon", sales: "1.3M+" },
      { albumId: 203, title: "Midnight Drive", sales: "2M+" },
      { albumId: 204, title: "Neon Horizon", sales: "1.3M+" },
      { albumId: 205, title: "Midnight Drive", sales: "2M+" },
      { albumId: 206, title: "Neon Horizon", sales: "1.3M+" },
    ],
  };

  return (
    <div className="card">
      <img
        className="image"
        src={artistData.profileImage}
        alt={artistData.artist.name}
      />
      <div style={{ padding: "15px" }}>
        <h1>{artistData.artist.name}</h1>
        <h4>Age: {artistData.age}</h4>
        <h4>
          Status:
          <span
            style={{
              backgroundColor: "purple",
              color: "white",
              borderRadius: "5px",
              padding: "5px",
            }}
          >
            {artistData.status}
          </span>
        </h4>

        <h4>
          Genres:
          {artistData.genres.map((item, x) => {
            return (
              <span
                style={{
                  backgroundColor: "lavender",
                  borderRadius: "5px",
                  padding: "5px",
                }}
              >
                {artistData.genres[x]}
              </span>
            );
          })}
        </h4>
        <h4>Albums</h4>
        {artistData.albums.map((item, x) => {
          return (
            <div>
              <span>{artistData.albums[x].title}</span>&nbsp;
              <span>{artistData.albums[x].sales}</span>
            </div>
          );
        })}
        {/* <div>
          <span>{artistData.albums[0].title}</span>&nbsp;
          <span>{artistData.albums[0].sales}</span>
        </div>
        <div>
          <span>{artistData.albums[1].title}</span>&nbsp;
          <span>{artistData.albums[1].sales}</span>
        </div> */}
      </div>
    </div>
  );
};

export default ArtistCard;
