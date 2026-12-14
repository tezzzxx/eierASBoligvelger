package org.example.eieras.buyer;

import java.time.Instant;
import org.example.eieras.buyer.enums.Role;

public record BuyerDto (
        String firstName,
        String lastName,
        Integer queuePosition,
        long queueSize,
        Role role,
        Instant submittedAt,
        String receiptReference){

}
