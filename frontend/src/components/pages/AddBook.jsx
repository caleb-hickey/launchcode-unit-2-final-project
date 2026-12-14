import { useState, useContext } from "react";
import { DataContext } from '../../context/DataContext.jsx'

function AddBook() {
  const { createBook } = useContext(DataContext);

  const [formData, setFormData] = useState({

    title: '',
    author: '',
    genre: '',
    pageLength: '',
    coverUrl: '',
    bookStatus: {
      owned: false,
      read: false,
      wishlist: false,
    },

  })
// error message strings for validation
  const errorMessages = {
    titleRequired: 'A title is required.',
    authorRequired: `An author's name is required.`,
    genreRequired: 'A genre is required.',
    pageLengthRequired: 'A number for page length is required.',
    coverUrlRequired: 'A valid URL for the cover is required.',
  }

  const [hasErrors, setHasErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
// validationchecker
  const isValid = () => {
    const pageLengthNum = Number(formData.pageLength);

    let isValidUrl = false; 
    try{
      new URL(formData.coverUrl);
      isValidUrl = true;
    } catch {
      isValidUrl = false;
    }
    return (
      formData.title.trim() !== '' &&
      formData.author.trim() !== '' &&
      formData.genre.trim() !== '' &&
      formData.pageLength.trim() !== '' &&
      !isNaN(pageLengthNum) &&
      pageLengthNum >0 &&
      formData.coverUrl.trim() !== '' &&
      isValidUrl
    )
  }
// handler to make changes and validate that both owned and wishlist cannot be checked at the same time
  function handleChange(e) {
    const { name, value, checked } = e.target;
    if (name === 'read' || name === 'owned' || name === 'wishlist') {
      setFormData(prev => ({
        ...prev,

        bookStatus: {
          ...prev.bookStatus,
          [name]: checked,
          owned: name === 'owned' ? checked: (name === 'wishlist' && checked ? false : prev.bookStatus.owned),
          wishlist: name === 'wishlist' ? checked : (name === 'owned' && checked ? false : prev.bookStatus.wishlist),
        },
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  }
// submission handler
  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValid()) {
      setHasErrors(true);
      return;
    }
    setHasErrors(false);
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const bookPayload = {
        title: formData.title,
        author: formData.author,
        genre: formData.genre,
        pageLength: formData.pageLength,
        coverUrl: formData.coverUrl,
        bookStatus: {
          owned: formData.bookStatus.owned,
          read: formData.bookStatus.read,
          wishlist: formData.bookStatus.wishlist,
        }
      };

      await createBook(bookPayload);

      setSubmitMessage('This book has been added to your library!');
      setFormData({
        title: '',
        author: '',
        genre: '',
        pageLength: '',
        coverUrl: '',
        bookStatus: {
          owned: false,
          read: false,
          wishlist: false
        }
      });
    } catch (err) {
      setSubmitMessage(err.message || 'Something went wrong, please try again');
    }
    finally {
      setIsSubmitting(false);
    }
  }
  // the form itself
  return (
    <div className="addBook">
      <h1 className="addBookHeader">Add a Book to your Library</h1>
      <p className="addBookInstructions">You can add any book you would like to your personal library. To do so, fill out the form below and click submit! All text fields are required, but the status buttons for "Read", "Owned", and "Wishlist" are not. If you have a not read a book, leave it unchecked!</p>
      <div className="addBookForm">
        <form onSubmit={handleSubmit}>
          <div className="addBookFormFields">
            <div className="formField">
              <label htmlFor="title">Title<br></br></label>
              <input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                style={{ borderColor: hasErrors && !formData.title.trim() ? 'red' : undefined }}
              />
            </div>
            <div className="formField">
              <label htmlFor="author">Author<br></br></label>
              <input
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                style={{ borderColor: hasErrors && !formData.author.trim() ? 'red' : undefined }}
              />
            </div>
            <div className="formField">
              <label htmlFor="genre">Genre<br></br></label>
              <input
                id="genre"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                style={{ borderColor: hasErrors && !formData.genre.trim() ? 'red' : undefined }}
              />
            </div>
            <div className="formField">
              <label htmlFor="pageLength">Page Length<br></br></label>
              <input
                id="pageLength"
                name="pageLength"
                value={formData.pageLength}
                onChange={handleChange}
                style={{ borderColor: hasErrors && (formData.pageLength.trim() === '' || isNaN(Number(formData.pageLength)) || Number(formData.pageLength) <= 0) ? 'red' : undefined}}
              />
              {hasErrors && (formData.pageLength.trim() && (
                <p style={{ color: 'red' }}>{errorMessages.pageLengthRequired}</p>
                  ))}
            </div>
            <div className="formField">
              <label htmlFor="coverUrl">URL for Book Cover Image<br></br></label>
              <input
                id="coverUrl"
                name="coverUrl"
                value={formData.coverUrl}
                onChange={handleChange}
                style={{
                  borderColor: hasErrors && (formData.coverUrl.trim() === '' || (() => {
                    try {
                      new URL(formData.coverUrl);
                      return false;
                    } catch {
                      return true;
                    }
                  })()) ? 'red' : undefined
                }}
              />
              {hasErrors && (formData.coverUrl.trim() && (
                <p style={{ color: 'red' }}>{errorMessages.coverUrlRequired}</p>
              ))}
            </div>
          </div>
          <div className="inputFormCheckboxes">
            <div>
              <label>
                <input
                  type="checkbox"
                  name="read"
                  value="read"
                  checked={formData.bookStatus.read}
                  onChange={handleChange}
                /> I have read this book
              </label>
            </div>
            <div>
              <label>
                <input
                  type="checkbox"
                  name="owned"
                  value="owned"
                  checked={formData.bookStatus.owned}
                  onChange={handleChange}
                /> I own this book
              </label>
            </div>
            <div>
              <label>
                <input
                  type="checkbox"
                  name="wishlist"
                  value="wishlist"
                  checked={formData.bookStatus.wishlist}
                  onChange={handleChange}
                /> Put this book on my wishlist
              </label>
            </div>
          </div>
          <button className="addBookButton"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Saving...' : 'Add Book'}
          </button>
          {submitMessage && <p>{submitMessage}</p>}
        </form>
      </div>
    </div>
  );
}

export default AddBook