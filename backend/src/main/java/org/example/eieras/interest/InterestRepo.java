package org.example.eieras.interest;

import java.util.List;
import org.example.eieras.apartment.Apartment;
import org.example.eieras.buyer.Buyer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterestRepo extends JpaRepository<Interest, Long> {

    List<Interest> findByBuyerOrderByCreatedAtAsc(Buyer buyer);

    long countByBuyer(Buyer buyer);

    boolean existsByBuyerAndApartment(Buyer buyer, Apartment apartment);

    void deleteByBuyerAndApartment(Buyer buyer, Apartment apartment);

    void deleteByBuyer(Buyer buyer);

    List<Interest> findByBuyerAndRankPositionIsNotNullOrderByRankPositionAsc(Buyer buyer);
}