package org.example.eieras.apartment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApartmentRepo extends JpaRepository<Apartment, Long> {
    List<Apartment> findAllByOrderByUnitNumberAsc();
}
