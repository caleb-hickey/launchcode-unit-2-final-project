export default class Book {
    constructor(id, title, author, genre, pageLength, coverUrl, read, owned, wishlist) {
        this.id  = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.pageLength = pageLength;
        this.coverUrl = coverUrl;
        this.bookStatus = {read, owned, wishlist};
    }
}