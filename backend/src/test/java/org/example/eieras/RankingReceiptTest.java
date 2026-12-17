package org.example.eieras;

import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.apartment.enums.ApartmentStatus;
import org.example.eieras.buyer.Buyer;
import org.example.eieras.buyer.BuyerRepo;
import org.example.eieras.common.ApiException;
import org.example.eieras.common.Sun;
import org.example.eieras.interest.Interest;
import org.example.eieras.interest.InterestRepo;
import org.example.eieras.project.Project;
import org.example.eieras.ranking.RankingService;
import org.example.eieras.ranking.ReceiptDto;
import org.example.eieras.ranking.ReceiptReferenceGenerator;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RankingReceiptTest {

    @Mock private InterestRepo interestRepo;
    @Mock private ApartmentRepo apartmentRepo;
    @Mock private BuyerRepo buyerRepo;
    @Mock private ReceiptReferenceGenerator referenceGenerator;

    @InjectMocks
    private RankingService rankingService;

    private final LocalDateTime deadline = LocalDateTime.of(2026, 12, 31, 23, 59);

    @Test
    void receiptThrowsWhenNotSubmitted() {
        Buyer buyer = new Buyer("test-buyer-9", "Nora", "Kristiansen");

        assertThatThrownBy(() -> rankingService.receipt(buyer))
                .isInstanceOf(ApiException.class)
                .hasMessageContaining("RECEIPT_NOT_FOUND");
    }

    @Test
    void receiptReturnsApartmentsInRankedOrder() {
        Buyer buyer = new Buyer("test-buyer-9", "Nora", "Kristiansen");
        buyer.markSubmitted("EIER-TEST-1");

        Interest first = interest(buyer, apartment("302"), 1);
        Interest second = interest(buyer, apartment("101"), 2);
        when(interestRepo.findByBuyerAndRankPositionIsNotNullOrderByRankPositionAsc(buyer))
                .thenReturn(List.of(first, second));

        ReceiptDto receipt = rankingService.receipt(buyer);

        assertThat(receipt.reference()).isEqualTo("EIER-TEST-1");
        assertThat(receipt.submittedAt()).isNotNull();
        assertThat(receipt.deadline()).isEqualTo(deadline);
        assertThat(receipt.apartments()).extracting(ReceiptDto.RankedApartment::rank).containsExactly(1, 2);
        assertThat(receipt.apartments()).extracting(r -> r.apartment().unitNumber()).containsExactly("302", "101");
    }

    private Interest interest(Buyer buyer, Apartment apartment, int rank) {
        Interest interest = new Interest(buyer, apartment);
        interest.setRankPosition(rank);
        return interest;
    }

    private Apartment apartment(String unitNumber) {
        Project project = new Project();
        project.setName("Testprosjekt");
        project.setCounty("Oslo");
        project.setMunicipality("Oslo");
        project.setSelectionDeadline(deadline);

        Apartment apartment = new Apartment();
        apartment.setUnitNumber(unitNumber);
        apartment.setPrice(6_000_000);
        apartment.setMarketPrice(7_000_000);
        apartment.setSizeSqm(60);
        apartment.setRooms(3);
        apartment.setFloor(3);
        apartment.setSun(Sun.ALL_DAY);
        apartment.setStatus(ApartmentStatus.AVAILABLE);
        apartment.setProject(project);
        return apartment;
    }
}