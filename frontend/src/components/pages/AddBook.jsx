import { useState, useContext } from "react";
import { DataContext } from '../../context/DataContext.jsx'

function AddBook() {
  const { createItem } = useContext(DataContext);

  const [formData, setFormData] = useState({

  })

  return (
    <div className = "addBook">

    </div>
  );
}

export default AddBook;