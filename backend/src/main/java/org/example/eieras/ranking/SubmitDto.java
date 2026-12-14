package org.example.eieras.ranking;

import java.time.Instant;
import java.util.List;

public record SubmitDto(
        String receiptReference,
        Instant submittedAt,
        List<Long> apartmentIds) {
}
