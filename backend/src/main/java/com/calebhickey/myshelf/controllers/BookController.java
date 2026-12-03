package com.calebhickey.myshelf.controllers;

import com.calebhickey.myshelf.models.Book;
import com.calebhickey.myshelf.repositories.BookRepository;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

//setting up the controller

@RestController
@RequestMapping("/api/books")
public class BookController {

// creating autowired instance of the BookRepository

    @Autowired
    BookRepository bookRepository;

// GET request

    @GetMapping(value = "/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getBookById(@PathVariable("id") int bookId) throws ResponseStatusException {
        Book book = bookRepository.findById(bookId).orElse(null);
        if (book == null) {
            String path = "/api/books/" + bookId;
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Resource not found"); // 404
        } else {
            return new ResponseEntity<>(book, HttpStatus.OK); // 200
        }
    }
//   GET all request
    @GetMapping("")
    ResponseEntity<?> getAllBooks() {
        List<Book> allBooks = bookRepository.findAll();
        return new ResponseEntity<>(allBooks, HttpStatus.OK);
    }

//    POST request
    @PostMapping("")
    public ResponseEntity<Book> addBook(@Valid @RequestBody Book book) {
        Book savedBook = bookRepository.save(book);
        return new ResponseEntity<>(book, HttpStatus.CREATED);
    }
//    DELETE Request
    @DeleteMapping("/{id}")
        public void deleteBook(@PathVariable Integer id) {
        bookRepository.deleteById(id);
    }

//    PUT Request
    @PutMapping("/{id}")
        public Book updateBook(@PathVariable Integer id, @RequestBody Book book) {
        book.setId(id);
        return bookRepository.save(book);
}
}
