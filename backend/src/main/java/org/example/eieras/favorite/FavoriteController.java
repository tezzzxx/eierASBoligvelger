package org.example.eieras.favorite;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.example.eieras.buyer.CurrentBuyer;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
public class FavoriteController{

    private final FavoriteService favoriteService;
    private final CurrentBuyer currentBuyer;

    @GetMapping
    public List<FavoriteResponse> list(){
        return favoriteService.list(currentBuyer.get());
    }

    @PostMapping("/{apartmentId}")
    public List<FavoriteResponse> add(@PathVariable Long apartmentId){
        return favoriteService.add(currentBuyer.get(), apartmentId);
    }

    @DeleteMapping("/{apartmentId}")
    public List<FavoriteResponse> remove(@PathVariable Long apartmentId){
        return favoriteService.remove(currentBuyer.get(), apartmentId);
    }

}