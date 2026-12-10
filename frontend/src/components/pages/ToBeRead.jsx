import BookCard from '../../assets/BookCard.jsx'


function ToBeRead ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksReadFalse = books.filter((book) => book.bookStatus.read === false && book.owned === true)
    return (
        <div>
            <h1 className="libraryCardHeader">Books I'm Going to Read</h1>
            <section className="bookCardContainer">
            {booksReadFalse.map((book) => (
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
        </div>
    );
}

export default ToBeRead;