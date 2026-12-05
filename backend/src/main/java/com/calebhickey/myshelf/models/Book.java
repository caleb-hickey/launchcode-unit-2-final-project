package com.calebhickey.myshelf.models;

import jakarta.persistence.*;

@Entity
public class Book {

//    Setting up the primary key field

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

//    setting up the fields

    private String title;
    private String author;
    private String genre;
    private int pageLength;
    private String coverUrl;

//    setting up the parent to child relationship with details

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "book_status_id",referencedColumnName = "id")
    private BookStatus bookStatus;

//    setting up the constructor

    public Book() {}
    public Book(Integer id, String title, String author, String genre, int pageLength, String coverUrl,BookStatus bookStatus) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.pageLength = pageLength;
        this.coverUrl = coverUrl;
        this.bookStatus = bookStatus;
    }



//    setting up the getters and setters


    public int getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public int getPageLength() {
        return pageLength;
    }

    public void setPageLength(int pageLength) {
        this.pageLength = pageLength;
    }

    public String getCoverUrl() {
        return coverUrl;
    }

    public void setCoverUrl(String coverUrl) {
        this.coverUrl = coverUrl;
    }

    public BookStatus getBookStatus() {
        return bookStatus;
    }

    public void setBookStatus(BookStatus bookStatus) {
        this.bookStatus = bookStatus;
    }
}
