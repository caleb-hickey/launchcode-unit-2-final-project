import logo from '../../assets/Images/logo.png'
import { useContext } from 'react';
import { DataContext } from '../../context/DataContext.jsx'

function HomePage() {

    const { allBooks } = useContext(DataContext);
    // const to go grab all books that are read: true from the collection
    const booksRead = (allBooks || []).filter(book => book.bookStatus.read === true);
    // const to calculate the total number of pages for books that are marked read: true
    const pagesRead = booksRead.reduce((sum, book) => sum + (Number(book.pageLength) || 0), 0);

    return(
        <div> 
            <div className="homepageBanner">
            <img className="homepageLogo" src={logo}></img>
            <h1>Welcome to myShelf!</h1>
            <h3>Your book collection manager, digitized</h3>
            </div>
            <div className="pageTracker">
                <h2>So far I have finished reading {booksRead.length} books for a total of {pagesRead.toLocaleString()} pages!</h2>
            </div>
        </div>
    );
}

export default HomePage