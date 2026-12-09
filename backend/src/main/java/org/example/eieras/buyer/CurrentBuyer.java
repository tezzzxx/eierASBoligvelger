package org.example.eieras.buyer;

import lombok.RequiredArgsConstructor;
import org.example.eieras.common.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CurrentBuyer {

    private final BuyerRepo buyerRepo;

    public Buyer get() {
        String bankidSubject = SecurityContextHolder.getContext().getAuthentication().getName();
        return buyerRepo.findByBankidSubject(bankidSubject)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED"));
    }
}




