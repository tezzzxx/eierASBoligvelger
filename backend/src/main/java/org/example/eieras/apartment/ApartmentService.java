package org.example.eieras.apartment;

import org.example.eieras.common.ApartmentDto;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ApartmentService {

    private final ApartmentRepo repo;

    public ApartmentService(ApartmentRepo repo) {
        this.repo = repo;
    }

    public List<ApartmentDto> findAll() {
        return repo.findAllByOrderByUnitNumberAsc()
                .stream()
                .map(ApartmentDto::from)
                .toList();
    }

    public ApartmentDto findById(Long id){
        Apartment apartment = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "APARTMENT_NOT_FOUND"));
        return ApartmentDto.from(apartment);
    }
}
