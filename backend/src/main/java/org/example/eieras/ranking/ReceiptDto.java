package org.example.eieras.ranking;

import org.example.eieras.common.ApartmentDto;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;

public record ReceiptDto(
        String reference,
        Instant submittedAt,
        Integer queuePosition,
        LocalDateTime deadline,
        List<RankedApartment> apartments
) {
    public record RankedApartment(int rank, ApartmentDto apartment) {}
}