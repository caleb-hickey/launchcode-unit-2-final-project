import BookCard from '../../assets/BookCard.jsx'


function BooksRead ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksReadTrue = books.filter((book) => book.bookStatus.read === true)
    return (
        <div>
            <h1 className="libraryCardHeader">Books I Have Read</h1>
            <section className="bookCardContainer">
            {booksReadTrue.map((book) => (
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

export default BooksRead;