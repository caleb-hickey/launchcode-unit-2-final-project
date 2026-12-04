package com.calebhickey.myshelf.dto;

public class BookStatusUpdateDTO {

    private Boolean owned;
    private Boolean read;
    private Boolean wishlist;

    public BookStatusUpdateDTO(Boolean owned, Boolean read, Boolean wishlist) {
        this.owned = owned;
        this.read = read;
        this.wishlist = wishlist;
    }

    public Boolean getOwned() {
        return owned;
    }

    public void setOwned(Boolean owned) {
        this.owned = owned;
    }

    public Boolean getRead() {
        return read;
    }

    public void setRead(Boolean read) {
        this.read = read;
    }

    public Boolean getWishlist() {
        return wishlist;
    }

    public void setWishlist(Boolean wishlist) {
        this.wishlist = wishlist;
    }
}
