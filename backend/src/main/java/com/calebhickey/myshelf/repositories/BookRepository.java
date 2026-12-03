package com.calebhickey.myshelf.repositories;

import com.calebhickey.myshelf.models.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookRepository extends JpaRepository<Book, Integer>{
}

//Summary of above: public type interface, I gave it the name BookRepository, it's extending the JpaRepository interface, imported above, looks for the Book entity, whose id is an int type
