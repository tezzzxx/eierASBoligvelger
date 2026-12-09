package org.example.eieras.apartment;

import org.example.eieras.common.ApartmentDto;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/apartments")
public class ApartmentController {

    private final ApartmentService service;


    public ApartmentController(ApartmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<ApartmentDto> findall() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ApartmentDto getById(@PathVariable Long id){
        return service.findById(id);
    }
}
