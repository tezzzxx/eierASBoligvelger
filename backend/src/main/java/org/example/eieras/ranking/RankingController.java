package org.example.eieras.ranking;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.example.eieras.buyer.CurrentBuyer;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/interests")
@RequiredArgsConstructor
public class RankingController {

    private final RankingService rankingService;
    private final CurrentBuyer currentBuyer;

    @PostMapping
    public SubmitDto submit(@RequestBody List<Long> apartmentIds) {
        return rankingService.submit(currentBuyer.get(), apartmentIds);
    }

    @GetMapping("/receipt")
    public ReceiptDto receipt() {
        return rankingService.receipt(currentBuyer.get());
    }
}
