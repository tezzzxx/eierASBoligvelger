package org.example.eieras.ranking;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.HashSet;
import java.util.List;

import lombok.RequiredArgsConstructor;
import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.buyer.Buyer;
import org.example.eieras.buyer.BuyerRepo;
import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.ApiException;
import org.example.eieras.interest.Interest;
import org.example.eieras.interest.InterestRepo;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class RankingService {

    private static final ZoneId OSLO = ZoneId.of("Europe/Oslo");

    private final InterestRepo interestRepo;
    private final ApartmentRepo apartmentRepo;
    private final BuyerRepo buyerRepo;
    private final ReceiptReferenceGenerator referenceGenerator;

    @Transactional
    public SubmitDto submit(Buyer buyer, List<Long> apartmentIds) {
        if (apartmentIds == null || apartmentIds.size() < 2 || apartmentIds.size() > 3 || apartmentIds.contains(null)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "RANKING_SIZE_INVALID");
        }
        if (new HashSet<>(apartmentIds).size() != apartmentIds.size()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "RANKING_DUPLICATE");
        }

        List<Apartment> apartments = apartmentIds.stream()
                .map(id -> apartmentRepo.findById(id)
                        .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "APARTMENT_NOT_FOUND")))
                .toList();

        LocalDateTime deadline = apartments.get(0).getProject().getSelectionDeadline();
        if (deadline != null && LocalDateTime.now(OSLO).isAfter(deadline)) {
            throw new ApiException(HttpStatus.CONFLICT, "DEADLINE_PASSED");
        }

        interestRepo.deleteByBuyer(buyer);
        interestRepo.flush();

        for (int i = 0; i < apartments.size(); i++) {
            Interest interest = new Interest(buyer, apartments.get(i));
            interest.setRankPosition(i + 1);
            interestRepo.save(interest);
        }

        String reference = buyer.getReceiptReference();
        if (reference == null) {
            reference = newUniqueReference();
        }
        buyer.markSubmitted(reference);
        buyerRepo.save(buyer);

        return new SubmitDto(reference, buyer.getSubmittedAt(), apartmentIds);
    }

    private String newUniqueReference() {
        String reference;
        do {
            reference = referenceGenerator.generate();
        } while (buyerRepo.existsByReceiptReference(reference));
        return reference;
    }

    @Transactional(readOnly = true)
    public ReceiptDto receipt(Buyer buyer) {
        if (buyer.getSubmittedAt() == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "RECEIPT_NOT_FOUND");
        }

        List<Interest> ranked = interestRepo.findByBuyerAndRankPositionIsNotNullOrderByRankPositionAsc(buyer);

        LocalDateTime deadline = ranked.isEmpty()
                ? null
                : ranked.get(0).getApartment().getProject().getSelectionDeadline();

        List<ReceiptDto.RankedApartment> apartments = ranked.stream()
                .map(i -> new ReceiptDto.RankedApartment(i.getRankPosition(), ApartmentDto.from(i.getApartment())))
                .toList();

        return new ReceiptDto(
                buyer.getReceiptReference(),
                buyer.getSubmittedAt(),
                buyer.getQueuePosition(),
                deadline,
                apartments
        );
    }

}