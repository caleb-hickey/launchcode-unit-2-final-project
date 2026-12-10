import { useState } from 'react'
import OwnedBooks from '../pages/OwnedBooks.jsx'
import BooksRead from '../pages/BooksRead.jsx'
import ToBeRead from '../pages/ToBeRead.jsx'
import BrowseBooks from '../pages/BrowseBooks.jsx'
import WishList from '../pages/WishList.jsx'

function Library({ books, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const [currentPage, setCurrentPage] = useState("BrowseBooks");
    return (
        <div>
            <nav className="libraryNavBar">
                <button className="libraryNavButton" onClick={() => setCurrentPage('BrowseBooks')}>Browse Books</button>
                <button className="libraryNavButton" onClick={() => setCurrentPage('OwnedBooks')}>Owned Books</button>
                <button className="libraryNavButton" onClick={() => setCurrentPage('BooksRead')}>Books Read</button>
                <button className="libraryNavButton" onClick={() => setCurrentPage('ToBeRead')}>To Be Read</button>
                <button className="libraryNavButton" onClick={() => setCurrentPage('WishList')}>Wish List</button>
            </nav>
            {currentPage === 'BrowseBooks' && <BrowseBooks  
                books={books} 
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}/>}
            {currentPage === 'OwnedBooks' && <OwnedBooks  
                books={books} 
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}/>}
            {currentPage === 'BooksRead' && <BooksRead  
                books={books} 
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}/>}
            {currentPage === 'ToBeRead' && <ToBeRead  
                books={books} 
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}/>}
            {currentPage === 'WishList' && <WishList  
                books={books} 
                toggleOwned={toggleOwned}
                toggleRead={toggleRead}
                toggleWishList={toggleWishList}
                deleteThisBook={deleteThisBook}/>}
        </div>
    )
}


export default Library;