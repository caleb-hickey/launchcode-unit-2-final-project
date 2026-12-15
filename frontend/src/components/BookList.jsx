import BookCard from '../assets/BookCard.jsx';

function BookList({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    return (
        <section className="bookCardContainer">
            {books.map((book) => (
                <BookCard 
                    key={book.id}
                    coverUrl={book.coverUrl}
                    title={book.title}
                    author={book.author}
                    genre={book.genre}
                    pageLength={book.pageLength}
                    id={book.id}
                    read={book.bookStatus.read}
                    owned={book.bookStatus.owned}
                    wishlist={book.bookStatus.wishlist}
                    toggleOwned={toggleOwned}
                    toggleRead={toggleRead}
                    toggleWishList={toggleWishList}
                    deleteThisBook={deleteThisBook}
                />
            ))}
             </section>
    );
}

export default BookList;