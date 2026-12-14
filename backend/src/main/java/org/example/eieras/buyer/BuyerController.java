package org.example.eieras.buyer;

import lombok.RequiredArgsConstructor;
import org.example.eieras.buyer.enums.Role;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/buyers")
@RequiredArgsConstructor
public class BuyerController {

    private final CurrentBuyer currentBuyer;
    private final BuyerRepo buyerRepo;

    @GetMapping("/me")
    @Transactional(readOnly = true)
    public BuyerDto me() {
        Buyer buyer = currentBuyer.get();
        return new BuyerDto(buyer.getFirstName(),
                buyer.getLastName(),
                buyer.getQueuePosition(),
                buyerRepo.countByRole(Role.BUYER),
                buyer.getRole(),
                buyer.getSubmittedAt(),
                buyer.getReceiptReference());
    }
}
