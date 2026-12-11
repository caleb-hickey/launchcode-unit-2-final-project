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
  const[submitMessage, setSubmitMessate] = useState('');

  const isValid = () => {
    return (
      formData.title.trim() !== '' &&
      formData.author.trim() !== '' &&
      formData.genre.trim() !== '' &&
      formData.pageLength.trim() !== '' &&
      formData.coverUrl.trim() !== '' 
    )
  }
  


  return (
    <div className = "addBook">

    </div>
  );
}

export default AddBook;