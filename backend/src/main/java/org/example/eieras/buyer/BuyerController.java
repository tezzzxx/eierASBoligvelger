package org.example.eieras.buyer;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/buyers")
@RequiredArgsConstructor
public class BuyerController {

    private final BuyerService buyerService;

    @GetMapping("/me")
    public BuyerDto me() {
        return buyerService.getMe();
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteMe() {
        buyerService.deleteMe();
        return ResponseEntity.noContent().build();
    }
}
