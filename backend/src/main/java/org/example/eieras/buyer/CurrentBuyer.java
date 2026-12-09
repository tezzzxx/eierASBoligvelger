package org.example.eieras.buyer;

import lombok.RequiredArgsConstructor;
import org.example.eieras.common.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

// midlertidlig løsning til BANKID --> Nuno må å flytte det fra NextAuth til Spring Boot med spring-boot-starter-oauth2-client

@Component
@RequiredArgsConstructor
public class CurrentBuyer {

    private final BuyerRepo buyerRepo;

    public Buyer get() {
        String bankidSubject = "test-buyer-9";              //hentes fra inogging nuno oppgave
        return buyerRepo.findByBankidSubject(bankidSubject)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED"));
    }
}




