package com.calebhickey.myshelf.repositories;

import com.calebhickey.myshelf.models.BookStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BookStatusRepository extends JpaRepository<BookStatus, Integer>{
}

//Summary of above: public type interface, I gave it the name BookRepository, it's extending the JpaRepository interface, imported above, looks for the BookStatus entity, whose id is an int type
