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

    // get all books (GET request)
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

    };

    // get one book (GET request by id)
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

    // update a updateBookStatus (PUT request)
    const updateBookStatus = async (book, fieldToToggle) => {
        const updatedBookStatus = {
            read: book.bookStatus.read,
            owned: book.bookStatus.owned,
            wishlist: book.bookStatus.wishlist
        };
        updatedBookStatus[fieldToToggle] = !updatedBookStatus[fieldToToggle];

        try {
            const response = await fetch(`http://localhost:8080/api/books/${book.id}/bookStatus`, {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                    },
                body: JSON.stringify(updatedBookStatus),
        });
        } catch (error) {
            setErrorMessage(error.message);
            setShowError(true);
        }
    };


    // delete a book (DELETE reqeust) 
    const deleteBook = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/books/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.ok) {
                return true;
            } else {
                return false;
            }
        } catch (error) {
            setErrorMessage(error.message);
            setShowError(true);
        }
    }; 

	useEffect(() => {
        fetchBooks();
        fetchBook();
        createBook();
        updateBookStatus();
        deleteBook();
        
	}, []);

	useEffect(() => {
		if (
			allBooks !== null &&
			allBookStatuses !== null
		) {
			setIsLoading(false);
		}
	}, [allBooks, allBookStatuses]);

    return (
        <DataContext.Provider
            value={{
                isLoading,
                allBooks,
                allBookStatuses,
                currentBooks,
                currentBookStatuses,
                setCurrentBooks,
                fetchBooks,
                fetchBook,
                createBook,
                updateBookStatus,
                deleteBook
            }}>{children}
        </DataContext.Provider>
    );

}