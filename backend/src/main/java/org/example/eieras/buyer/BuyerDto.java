package org.example.eieras.buyer;

import java.time.Instant;
import java.time.LocalDateTime;

import org.example.eieras.buyer.enums.Role;
import org.example.eieras.common.Sun;

public record BuyerDto (
        String firstName,
        String lastName,
        Integer queuePosition,
        long queueSize,
        Role role,
        Instant submittedAt,
        String receiptReference,
        LocalDateTime deadline,
        SavedFilters savedFilters)
{
    public record SavedFilters(Long maxPrice, Integer minRooms, String floors, Sun sun) {}

    public static BuyerDto from(Buyer buyer, long queueSize, LocalDateTime deadline) {
        return new BuyerDto(
                buyer.getFirstName(),
                buyer.getLastName(),
                buyer.getQueuePosition(),
                queueSize,
                buyer.getRole(),
                buyer.getSubmittedAt(),
                buyer.getReceiptReference(),
                deadline,
                new SavedFilters(
                        buyer.getFilterMaxPrice(),
                        buyer.getFilterMinRooms(),
                        buyer.getFilterFloors(),
                        buyer.getFilterSun()
                )
        );
    }
}
