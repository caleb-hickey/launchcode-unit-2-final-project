import BookList from '../BookList.jsx';


function WishList ({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const booksOnWishList = books.filter((book) => book.bookStatus.wishlist === true)
    return (
        <div>
            <h1 className="libraryCardHeader">My Wishlist</h1>
            <BookList
                books={booksOnWishList}
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}
            />
        </div>
    );
}

export default WishList

//code from the practice-react-app project will be helpful in loading cards onto this page