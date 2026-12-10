import BookCard from '../../assets/BookCard.jsx'


function WishList ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksOnWishList = books.filter((book) => book.bookStatus.wishlist === true)
    return (
        <div>
            <h1 className="libraryCardHeader">My Wishlist</h1>
            <section className="bookCardContainer">
            {booksOnWishList.map((book) => (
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

export default WishList

//code from the practice-react-app project will be helpful in loading cards onto this page