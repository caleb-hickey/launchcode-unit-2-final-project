package com.calebhickey.myshelf.controllers;

import jakarta.validation.Valid;
import com.calebhickey.myshelf.models.Book;
import com.calebhickey.myshelf.models.BookStatus;
import com.calebhickey.myshelf.repositories.BookRepository;
import com.calebhickey.myshelf.repositories.BookStatusRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.ArrayList;
import java.util.List;

//setting up the controller

@RestController
@RequestMapping("/api/books")
public class BookController {

// creating autowired instance of the BookRepository

    @Autowired
    BookRepository bookRepository;

// GET request

    @GetMapping(value = "/api/books/{id}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getBookById(@PathVariable int bookId) throws ResponseStatusException {
        Book book = bookRepository.findById(bookId).orElse(null);
        if (book == null) {
            String path = "/api/books/" + bookId;
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Resource not found"); // 404
        } else {
            return new ResponseEntity<>(book, HttpStatus.OK); // 200
        }
    }

}
