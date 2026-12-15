import BookList from '../BookList.jsx';


function BooksRead ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksReadTrue = books.filter((book) => book.bookStatus.read === true)
    return (
        <div>
            <h1 className="libraryCardHeader">Books I Have Read</h1>
            <BookList
                books={booksReadTrue}
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}
            />
        </div>
    );
}

export default BooksRead;