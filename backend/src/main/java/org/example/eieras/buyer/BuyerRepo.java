package org.example.eieras.buyer;

import java.util.Optional;
import org.example.eieras.buyer.enums.Role;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BuyerRepo extends JpaRepository<Buyer, Long>{

    Optional<Buyer> findByBankidSubject(String bankidSubject);

    long countByRole (Role role);

    boolean existsByReceiptReference(String receiptReference);
}

