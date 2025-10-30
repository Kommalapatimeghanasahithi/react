import "./bookCard.css";

const BookCard = () => {
  const bookDetails = {
    book: { isbn: "978-3-16-148410-0", title: "Wonders of Nature" },
    genres: ["Adventure", "Photography", "Science"],
    availability: "Available",
    year: 2021,
    coverImage:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    reviews: [
      { reviewId: 11, comment: "Inspirational read!", stars: 5 },
      { reviewId: 12, comment: "Great photos and info", stars: 4 },
    ],
  };

  return (
    <div className="book-card">
      <img
        className="cover"
        src={bookDetails.coverImage}
        alt={bookDetails.book.title}
      />

      <div className="info">
        <h2>{bookDetails.book.title}</h2>
        <h4 className="year">Year: {bookDetails.year}</h4>
        <h4>
          <strong>ISBN:</strong> {bookDetails.book.isbn}
        </h4>

        <div>
          <span className="availability">{bookDetails.availability}</span>
        </div>
        <div className="genres">
          <span className="label">Genres:</span>
          {bookDetails.genres.map((genre, idx) => (
            <span className="genre" key={idx}>
              {genre}
            </span>
          ))}
        </div>
        <div className="reviews">
          <h4>Reviews</h4>
          {bookDetails.reviews.map((index, x) => (
            <div className="review-row" key={index.reviewId}>
              <span className="comment">"{index.comment}"</span>
              <span className="stars">⭐{index.stars}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookCard;
