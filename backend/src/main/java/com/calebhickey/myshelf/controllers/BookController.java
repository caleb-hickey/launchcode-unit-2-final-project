package com.calebhickey.myshelf.controllers;

import com.calebhickey.myshelf.models.Book;
import com.calebhickey.myshelf.models.BookStatus;
import com.calebhickey.myshelf.repositories.BookRepository;
import com.calebhickey.myshelf.repositories.BookStatusRepository;
import com.calebhickey.myshelf.dto.BookStatusUpdateDTO;

import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;
import java.util.Optional;

//setting up the controller

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/books")
public class BookController {

// creating autowired instance of the BookRepository and BookStatusRepository

    @Autowired
    BookRepository bookRepository;

    @Autowired
    BookStatusRepository bookStatusRepository;

// GET request

    @GetMapping("/{id}")
    public Optional<Book>getBookById(@PathVariable Integer id) {
        return bookRepository.findById(id);
    }
//   GET all request
    @GetMapping("")
    public ResponseEntity<List<Book>> getAllBooks() {
        List<Book> allBooks = bookRepository.findAll();
        return new ResponseEntity<>(allBooks, HttpStatus.OK);
    }

//    POST request
    @PostMapping("")
    public ResponseEntity<Book> addBook(@Valid @RequestBody Book book) {
        Book savedBook = bookRepository.save(book);
        return new ResponseEntity<>(savedBook, HttpStatus.CREATED);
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

//    PUT Book Statuses Request
    @PutMapping("/{id}/bookStatus")
    public BookStatus updateBookStatus(@PathVariable Integer id, @RequestBody BookStatusUpdateDTO dto) {
        BookStatus existingBookStatus = bookRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Status not found with id: " + id)).getBookStatus();
        existingBookStatus.setOwned(dto.getOwned());
        existingBookStatus.setRead(dto.getRead());
        existingBookStatus.setWishlist(dto.getWishlist());
        return bookStatusRepository.save(existingBookStatus);

    }


}
