package org.example.eieras.buyer;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Component
public class AdminInitializer implements CommandLineRunner {

    private final BuyerRepo buyerRepo;
    private final String adminSubject;

    public AdminInitializer(BuyerRepo buyerRepo, @Value("${admin.bankid-subject:}") String adminSubject) {
        this.buyerRepo = buyerRepo;
        this.adminSubject = adminSubject;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (adminSubject.isBlank()) {
            log.warn("ADMIN_BANKID_SUBJECT is not set. No admin user will be created.");
            return;
        }
        if (buyerRepo.findByBankidSubject(adminSubject).isEmpty()) {
            buyerRepo.save(Buyer.admin(adminSubject, "Admin", "Admin"));
            log.info("Admin user created");
        }
    }
}

