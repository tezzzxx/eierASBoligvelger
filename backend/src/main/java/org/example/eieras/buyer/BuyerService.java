package org.example.eieras.buyer;

import lombok.RequiredArgsConstructor;
import org.example.eieras.buyer.enums.Role;
import org.example.eieras.interest.InterestRepo;
import org.example.eieras.project.Project;
import org.example.eieras.project.ProjectRepo;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class BuyerService {

    private final CurrentBuyer currentBuyer;
    private final BuyerRepo buyerRepo;
    private final InterestRepo interestRepo;
    private final ProjectRepo projectRepo;

    @Transactional(readOnly = true)
    public BuyerDto getMe() {
        Buyer buyer = currentBuyer.get();
        long queueSize = buyerRepo.countByRole(Role.BUYER);
        LocalDateTime deadline = projectRepo.findFirstByOrderByProjectIdAsc()
                .map(Project::getSelectionDeadline)
                .orElse(null);
        return BuyerDto.from(buyer, queueSize, deadline);
    }

    @Transactional
    public void deleteMe() {
        Buyer buyer = currentBuyer.get();
        interestRepo.deleteByBuyer(buyer);
        buyerRepo.delete(buyer);
    }
}
