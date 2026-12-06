import { createContext, useEffect, useState } from 'react';

export const DataContext = createContext();

export const DataContextProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);

    // error handling modal
    const [showError, setShowError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("")

    const [allBooks, setAllBooks] = useState(null);
    const [currentBooks, setCurrentBooks] = useState(null);
    const [allBookStatuses, setAllBookStatuses] = useState(null);
    const [currentBookStatuses, setCurrentBookStatuses] = useState(null);

    // get all books
    const fetchBooks = async () => {
        const books = [];

        try {
            const response = await fetch(`http://localhost:8080/api/books`);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || `ERROR - Status ${response.status}`,
                );
            } else {
                    const data = await response.json();

                    data.forEach(book => {
                        let newBook = Book(
                            book.id,
                            book.title,
                            book.author,
                            book.genre,
                            book.pageLength,
                            book.coverUrl,
                            book.bookStatus.read,
                            book.bookStatus.owned,
                            book.bookStatus.wishlist
                        );
                        books.push(newBook);
                    });
                }
            } catch (error) {
                setErrorMessage(error.message);
                setShowError(true);
        }
    };

    // get one book
    const fetchBook = async (id) => {
        const book = [];

        try {
            const response = await fetch (`http://localhost:8080/api/books/${id}`);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || `ERROR - Status ${response.status}`,
                );
                } else {
                    const book = await response.json();

                    data.forEach(book => {
                        let newBook = Book(
                            book.id,
                            book.title,
                            book.author,
                            book.genre,
                            book.pageLength,
                            book.coverUrl,
                            book.bookStatus.read,
                            book.bookStatus.owned,
                            book.bookStatus.wishlist
                        );
                    });
                }
            } catch (error) {
                setErrorMessage(error.message);
                setShowError(true);
        }
    };

    // create a book (POST request)
    const createBook = async (newBookData) => {
        const newBook = [];

        try {
            const response = await fetch(`http://localhost:8080/api/books`, {
                method: 'POST',
                headers: {
                'Content-Type': 'application/json',
                    },
                body: JSON.stringify(newBookData),
        });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || `ERROR - Status ${response.status}`,
                );
            } else {
                    const book = await response.json();

                        let newBook = Book(
                            book.id,
                            book.title,
                            book.author,
                            book.genre,
                            book.pageLength,
                            book.coverUrl,
                            book.bookStatus.read,
                            book.bookStatus.owned,
                            book.bookStatus.wishlist
                        );
                }
            } catch (error) {
                setErrorMessage(error.message);
                setShowError(true);
        }
    };

    // const updateBook;

    // const updateBookStatus;

    // const deleteBook; 
}