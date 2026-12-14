Instructions for launching the app (more will be added to this README after submission to fulfill milestone 3)

Setup Instructions

1. Clone the repository
Bash git clone https://github.com/caleb-hickey/launchcode-unit-2-final-project.git
cd launchcode-unit-2-final-project

2. Set up MySQL
Make sure MySQL is running locally.
Create the database and user that the app expects:

    SQLCREATE DATABASE myshelf;
    CREATE USER 'myshelfuser'@'localhost' IDENTIFIED BY 'myshelf123!';
    GRANT ALL PRIVILEGES ON myshelf.* TO 'myshelfuser'@'localhost';
    FLUSH PRIVILEGES;

3. Load seed data

Run the following block to insert seed data into your database: 

        -- 1984
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('1984', 'George Orwell', 'Dystopian', 328, 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Alchemist
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, true);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Alchemist', 'Paulo Coelho', 'Fiction', 208, 'https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Atomic Habits
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Atomic Habits', 'James Clear', 'Self-Help', 320, 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Band of Brothers
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Band of Brothers', 'Stephen E. Ambrose', 'History', 336, 'https://m.media-amazon.com/images/I/71kJBzlLDVL._SL1500_.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Brave New World
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Brave New World', 'Aldous Huxley', 'Dystopian', 288, 'https://covers.openlibrary.org/b/isbn/9780060850524-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Catcher in the Rye
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, true);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Catcher in the Rye', 'J.D. Salinger', 'Fiction', 277, 'https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Citizen Soldiers
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Citizen Soldiers', 'Stephen E. Ambrose', 'History', 528, 'https://m.media-amazon.com/images/I/71tQwur42DL._SL1500_.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Clean Code
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Clean Code', 'Robert C. Martin', 'Programming', 464, 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Count of Monte Cristo
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, true);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Count of Monte Cristo', 'Alexandre Dumas', 'Classic Fiction', 1276, 'https://covers.openlibrary.org/b/isbn/9780140449266-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Dune
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Dune', 'Frank Herbert', 'Science Fiction', 688, 'https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Fellowship of the Ring
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Fellowship of the Ring', 'J.R.R. Tolkien', 'Fantasy', 423, 'https://covers.openlibrary.org/b/isbn/9780547928210-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Great Gatsby
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Great Gatsby', 'F. Scott Fitzgerald', 'Classic Fiction', 180, 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Hobbit
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 310, 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- How to Win Friends and Influence People
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, true);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('How to Win Friends and Influence People', 'Dale Carnegie', 'Self-Help', 288, 'https://covers.openlibrary.org/b/isbn/9780671027032-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Intelligent Investor
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Intelligent Investor', 'Benjamin Graham', 'Finance', 640, 'https://covers.openlibrary.org/b/isbn/9780060555665-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Lonesome Dove
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Lonesome Dove', 'Larry McMurtry', 'Western', 858, 'https://covers.openlibrary.org/b/isbn/9780671683900-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Martian
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Martian', 'Andy Weir', 'Science Fiction', 387, 'https://m.media-amazon.com/images/I/71Tp86ptAtL._SL1500_.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Name of the Wind
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, true);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Name of the Wind', 'Patrick Rothfuss', 'Fantasy', 662, 'https://m.media-amazon.com/images/I/91KI2bIJUgL._SL1500_.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Pragmatic Programmer
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Pragmatic Programmer', 'David Thomas, Andrew Hunt', 'Programming', 352, 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Project Hail Mary
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Project Hail Mary', 'Andy Weir', 'Science Fiction', 496, 'https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Psychology of Money
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, true);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Psychology of Money', 'Morgan Housel', 'Finance', 256, 'https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- The Road
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('The Road', 'Cormac McCarthy', 'Fiction', 287, 'https://covers.openlibrary.org/b/isbn/9780307387899-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- Sapiens: A Brief History of Humankind
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('Sapiens: A Brief History of Humankind', 'Yuval Noah Harari', 'Nonfiction', 464, 'https://covers.openlibrary.org/b/isbn/9780062316110-L.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- To Kill a Mockingbird
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (true, true, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('To Kill a Mockingbird', 'Harper Lee', 'Classic Fiction', 336, 'https://m.media-amazon.com/images/I/81aY1lxk+9L._SL1500_.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;

        -- You Don't Know JS Yet
        INSERT INTO book_status (owned, is_read, wishlist) VALUES (false, false, false);
        SET @sid = LAST_INSERT_ID();
        INSERT INTO book (title, author, genre, page_length, cover_url, book_status_id) VALUES ('You Don''t Know JS Yet', 'Kyle Simpson', 'Programming', 143, 'https://m.media-amazon.com/images/I/61sAMmSyhZL._SL1360_.jpg', @sid);
        UPDATE book_status SET book_id = LAST_INSERT_ID() WHERE id = @sid;


4. Start the backend
Bash cd backend
./mvnw spring-boot:run
(On Windows use mvnw.cmd spring-boot:run.)
The backend runs on port 8080 by default.
spring.jpa.hibernate.ddl-auto=update will create or update the tables automatically.


5. Start the frontend (in a new terminal)
Bashcd frontend
npm install
npm run dev
The frontend runs on http://localhost:5173 (Vite).

6. Use the app
Open http://localhost:5173 in a browser.
The frontend is configured to talk to the backend at http://localhost:8080.