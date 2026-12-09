package org.example.eieras.compare;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/apartments")
@RequiredArgsConstructor

public class CompareController {

    private final CompareService compareService;

    @GetMapping("/compare")
    public CompareResponse compare(@RequestParam Long a, @RequestParam Long b){
        return compareService.compare(a, b);
    }
}



