import BookList from '../BookList.jsx';

function BrowseBooks ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    return (
        <div>
            <h1 className="libraryCardHeader">Browse All Books</h1>
            <BookList
                books={books}
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}
            />
        </div>
    );
}

export default BrowseBooks;


