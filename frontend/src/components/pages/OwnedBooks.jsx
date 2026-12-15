import BookList from '../BookList.jsx';

function OwnedBooks ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksOwned = books.filter((book) => book.bookStatus.owned === true)
    return (
        <div>
            <h1 className="libraryCardHeader">Books I Own</h1>
            <BookList
                books={booksOwned}
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}
            />
        </div>
    );
}

export default OwnedBooks;