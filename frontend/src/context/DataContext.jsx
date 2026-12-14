import { createContext, useEffect, useState } from 'react';
import Book from '../classes/book.js';

export const DataContext = createContext();

export const DataContextProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);

    // error handling
    const [showError, setShowError] = useState(false);
    const [errorMessage, setErrorMessage] = useState("")

    const [allBooks, setAllBooks] = useState(null);
    const [currentBooks, setCurrentBooks] = useState(null);
    const [currentBook, setCurrentBook] = useState(null);

    // get all books (GET request)
    const fetchBooks = async () => {
        let books = null;

        try {
            const response = await fetch(`http://localhost:8080/api/books`);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || `ERROR - Status ${response.status}`,
                );
            } else {
                    const data = await response.json();
                        books = data.map(book => new Book (
                            book.id,
                            book.title,
                            book.author,
                            book.genre,
                            book.pageLength,
                            book.coverUrl,
                            book.bookStatus.read,
                            book.bookStatus.owned,
                            book.bookStatus.wishlist
                        ));
                    }
                    
            } catch (error) {
                setErrorMessage(error.message);
                setShowError(true);
        } finally {
			setAllBooks(books);
			setCurrentBooks(books);
            setIsLoading(false);
		}
    };

    // get one book (GET request by id)
    const fetchBook = async (id) => {
        let book = null;

        try {
            const response = await fetch (`http://localhost:8080/api/books/${id}`);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    errorData.message || `ERROR - Status ${response.status}`,
                );
                } else {
                    const bookData = await response.json();

                    book = Book(
                            bookData.id,
                            bookData.title,
                            bookData.author,
                            bookData.genre,
                            bookData.pageLength,
                            bookData.coverUrl,
                            bookData.bookStatus.read,
                            bookData.bookStatus.owned,
                            bookData.bookStatus.wishlist
                        );
                }
                
            } catch (error) {
                setErrorMessage(error.message);
                setShowError(true);
        }
        finally {
            setCurrentBook(book);
            setIsLoading(false);
        }
    };

    // create a book (POST request)
    const createBook = async (newBookData) => {
        let newBook = null;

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

                        newBook = new Book(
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
                throw error;
        }
        finally {
            if (newBook) {
                setAllBooks(prev => {
                    const updated = [...prev, newBook];
                    return updated.sort((a, b) => 
                    a.title.localeCompare(b.title, undefined, {sensitivity: 'base'})
                );
            });
        }
            setIsLoading(false)
        }
    };

    // update a updateBookStatus (PUT request)
    const updateBookStatus = async (book, fieldToToggle) => {
        let updatedBookStatus = {
            read: book.bookStatus.read,
            owned: book.bookStatus.owned,
            wishlist: book.bookStatus.wishlist
        };
        updatedBookStatus[fieldToToggle] = !updatedBookStatus[fieldToToggle];

        if (fieldToToggle === "owned" && updatedBookStatus.wishlist === true) {
            updatedBookStatus.wishlist = false;
        }

        if (fieldToToggle === "wishlist" && updatedBookStatus.owned === true) {
            updatedBookStatus.owned = false;
        }

        let success = false;

        try {
            const response = await fetch(`http://localhost:8080/api/books/${book.id}/bookStatus`, {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                    },
                body: JSON.stringify(updatedBookStatus),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(
                errorData.message || `ERROR - Status ${response.status}`,
                );
            }
            success = true;
        } catch (error) {
            setErrorMessage(error.message);
            setShowError(true);
        }
        finally {
            if (success) {
                setAllBooks(prev => 
                    prev.map(currentBook =>
                        currentBook.id === book.id 
                            ? {...currentBook, bookStatus: { ...currentBook.bookStatus, ...updatedBookStatus}}
                            : currentBook
                ))
            }
            setIsLoading(false);
        }
    };


    // delete a book (DELETE reqeust) 
    const deleteBook = async (id) => {
        let success = false;
        try {
            const response = await fetch(`http://localhost:8080/api/books/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.ok) {
                success = true;
            } else {
                const errorData = await response.json();
                throw new Error(errorData.message || `ERROR - Status ${response.status}`)
            }
            success = true;
        } catch (error) {
            setErrorMessage(error.message);
            setShowError(true);
        }
        finally {
            if (success) {
                setAllBooks(prev => prev.filter(item => item.id !== id));
            }
            setIsLoading(false);
        }
    }; 

	useEffect(() => {
        fetchBooks();
	}, []);

	useEffect(() => {
		if (
			allBooks !== null
		) {
			setIsLoading(false);
		}
	}, [allBooks]);

    return (
        <DataContext.Provider
            value={{
                isLoading,
                showError,
                setShowError,
                errorMessage,
                allBooks,
                currentBooks,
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