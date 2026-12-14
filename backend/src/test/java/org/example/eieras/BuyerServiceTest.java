package org.example.eieras;

import org.example.eieras.buyer.*;
import org.example.eieras.buyer.enums.Role;
import org.example.eieras.interest.InterestRepo;
import org.example.eieras.project.Project;
import org.example.eieras.project.ProjectRepo;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InOrder;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.inOrder;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BuyerServiceTest {

    @Mock
    private CurrentBuyer currentBuyer;

    @Mock
    private BuyerRepo buyerRepo;

    @Mock
    private InterestRepo interestRepo;

    @Mock
    private ProjectRepo projectRepo;

    @InjectMocks
    private BuyerService buyerService;

    private Buyer testBuyer() {
        Buyer buyer = new Buyer("test-buyer-9", "Nora", "Kristiansen");
        ReflectionTestUtils.setField(buyer, "queuePosition", 9);
        return buyer;
    }

    @Test
    void getMeReturnsBuyerQueueAndDeadline() {
        LocalDateTime deadline = LocalDateTime.of(2026, 12, 31, 23, 59);
        Project project = new Project();
        project.setSelectionDeadline(deadline);

        when(currentBuyer.get()).thenReturn(testBuyer());
        when(buyerRepo.countByRole(Role.BUYER)).thenReturn(32L);
        when(projectRepo.findFirstByOrderByProjectIdAsc()).thenReturn(Optional.of(project));

        BuyerDto result = buyerService.getMe();

        assertThat(result.firstName()).isEqualTo("Nora");
        assertThat(result.lastName()).isEqualTo("Kristiansen");
        assertThat(result.queuePosition()).isEqualTo(9);
        assertThat(result.queueSize()).isEqualTo(32);
        assertThat(result.role()).isEqualTo(Role.BUYER);
        assertThat(result.deadline()).isEqualTo(deadline);
        assertThat(result.submittedAt()).isNull();
    }

    @Test
    void getMeHasNoDeadlineWhenThereIsNoProject() {
        when(currentBuyer.get()).thenReturn(testBuyer());
        when(buyerRepo.countByRole(Role.BUYER)).thenReturn(32L);
        when(projectRepo.findFirstByOrderByProjectIdAsc()).thenReturn(Optional.empty());

        BuyerDto result = buyerService.getMe();

        assertThat(result.deadline()).isNull();
    }

    @Test
    void deleteMeRemovesInterestsBeforeBuyer() {
        Buyer buyer = testBuyer();
        when(currentBuyer.get()).thenReturn(buyer);

        buyerService.deleteMe();

        InOrder order = inOrder(interestRepo, buyerRepo);
        order.verify(interestRepo).deleteByBuyer(buyer);
        order.verify(buyerRepo).delete(buyer);
    }
}
