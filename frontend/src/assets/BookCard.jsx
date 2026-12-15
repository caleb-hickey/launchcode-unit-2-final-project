import { useState } from 'react'
import StatusButton from '../components/StatusButton.jsx'

// This card is the mvp of this project. It contains all the information for each book, only displays on the pages where it should be rendered based on bool values, and has buttons to change those statuses

function BookCard ({ title, author, coverUrl, genre, pageLength, owned, read, wishlist, id, toggleOwned, toggleRead, toggleWishList, deleteThisBook }) {
    const [openDetails, setOpenDetails] = useState(false);
    
    return (
        <div className= "BookCard">
            <img src={coverUrl} className= "BookCoverImage" alt="Book cover"></img>
            <p className= "BookCardTitle"><b>Title:</b> {title}</p>
            <p className= "BookCardAuthor"><b>Author:</b> {author}</p>
                {openDetails && (
                    <div className="bookDetails">
                        <p className= "BookDetailsGenre"><b>Genre:</b> {genre}</p>
                        <p className= "BookDetailsPageLength"><b>Page Count:</b> {pageLength} pages</p>
                        {/* These toggle buttons are used to switch the bool values for the owned, read, and wishlist statuses */}
                            <section className="bookToggleButtons">
                                <StatusButton 
                                    isOn={owned}
                                    onLabel="I don't own this"
                                    offLabel="I own this"
                                    onClick={() => toggleOwned(id)}
                                />
                                <StatusButton 
                                    isOn={read}
                                    onLabel="I haven't read this"
                                    offLabel="I have read this"
                                    onClick={() => toggleRead(id)}
                                />
                                 <StatusButton 
                                    isOn={wishlist}
                                    onLabel="Take off my wishlist"
                                    offLabel="Add to my wishlist"
                                    onClick={() => toggleWishList(id)}
                                />
                            </section>
                    </div>
                )}
            <button className="detailsButton" onClick={() => setOpenDetails(!openDetails)}>{openDetails ? 'Hide Details' : 'Show Details'}</button>
            <button className="deleteButton" onClick={() => deleteThisBook(id)}>Delete Book</button>
        </div>
    );
}

export default BookCard;