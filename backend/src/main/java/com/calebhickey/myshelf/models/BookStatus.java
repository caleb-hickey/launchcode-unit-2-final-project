package com.calebhickey.myshelf.models;

import jakarta.persistence.*;

@Entity
public class BookStatus {

//    Setting up the primary key field

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

//    setting up the fields

    private boolean owned;
    @Column(name = "is_read")
    private boolean read;
//    had to add the @Column annotation because "read" is a reserved keyword in mySQL
    private boolean wishlist;

//    setting up the constructor

    public BookStatus() {}
    public BookStatus(Integer id, boolean owned, boolean read, boolean wishlist) {
        this.id = id;
        this.owned = owned;
        this.read = read;
        this.wishlist = wishlist;
    }


//    setting up the child to parent relationship

    @OneToOne
    @JoinColumn(name = "book_id", unique = true)
    private Book book;

//    setting up the getters and setters


    public boolean isWishlist() {
        return wishlist;
    }

    public void setWishlist(boolean wishlist) {
        this.wishlist = wishlist;
    }

    public boolean isRead() {
        return read;
    }

    public void setRead(boolean read) {
        this.read = read;
    }

    public boolean isOwned() {
        return owned;
    }

    public void setOwned(boolean owned) {
        this.owned = owned;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }
}
