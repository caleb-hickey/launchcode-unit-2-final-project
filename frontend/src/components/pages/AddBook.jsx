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
      owned: '',
      read: '',
      wishlist: '',
      },
    
  })

  const errorMessages = {
    titleRequired: 'A title is required.',
    authorRequired: `An author's name is required.`,
    genreRequired: 'A genre is required.',
    pageLengthRequired: 'A number for page length is required.',
    coverUrlRequired: 'A URL for the cover is required.',
  }

  const[hasErrors, setHasErrors] = useState(false);
  const[isSubmitting, setIsSubmitting] = useState(false);
  const[submitMessage, setSubmitMessage] = useState('');

  const isValid = () => {
    return (
      formData.title.trim() !== '' &&
      formData.author.trim() !== '' &&
      formData.genre.trim() !== '' &&
      formData.pageLength.trim() !== '' &&
      formData.coverUrl.trim() !== '' 
    )
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }))
  }
  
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
          owned: formData.owned,
          read: formData.read,
          wishlist: formData.wishlist,
        }
      };

    await createBook(bookPayload);

    setSubmitMessage('This book has been added to your library!');
    setFormData({ 
      title: '', 
      author: '', 
      genre: '', 
      pageLength: Number(formData.pageLength),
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
  return (

    <form onSubmit={handleSubmit}>
      <div className = "addBook">
        <h1 className="addBookHeader">Add a Book to your Library</h1>
        <p className="addBookInstructions">You can add any book you would like to your personal library. To do so, fill out the form below and click submit! All text fields are required, but the status buttons for "Read", "Owned", and "Wishlist" are not. If you have a not read a book, leave it unchecked!</p>
      </div>
    </form>

  );
}
export default AddBook