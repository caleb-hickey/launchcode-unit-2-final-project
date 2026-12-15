import BookList from '../BookList.jsx';


function ToBeRead ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksReadFalse = books.filter((book) => book.bookStatus.read === false && book.owned === true)
    return (
        <div>
            <h1 className="libraryCardHeader">Books I'm Going to Read</h1>
            <BookList
                books={booksReadFalse}
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}
            />
        </div>
    );
}

export default ToBeRead;