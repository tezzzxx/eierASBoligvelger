package org.example.eieras.apartment;

import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.Sun;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/apartments")
public class ApartmentController {

    private final ApartmentService service;


    public ApartmentController(ApartmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<ApartmentDto> getAll(
            @RequestParam(required = false) Long maxPrice,
            @RequestParam(required = false) Integer minRooms,
            @RequestParam(required = false) List<Integer> floors,
            @RequestParam(required = false) Sun sun,
            @RequestParam(required = false) String county,
            @RequestParam(required = false) String municipality
    ) {
        return service.findAll(maxPrice, minRooms, floors, sun, county, municipality);
    }

    @GetMapping("/{id}")
    public ApartmentDto getById(@PathVariable Long id){
        return service.findById(id);
    }
}
