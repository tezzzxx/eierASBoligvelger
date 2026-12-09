package org.example.eieras.apartment;

import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.Sun;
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

    public List<ApartmentDto> findAll(Long maxPrice, Integer minRooms, List<Integer> floors,
                                      Sun sun, String county, String municipality) {
        return repo.findAllByOrderByUnitNumberAsc()
                .stream()
                .filter(a -> maxPrice == null || a.getPrice() <= maxPrice)
                .filter(a -> minRooms == null || a.getRooms() >= minRooms)
                .filter(a -> floors == null || floors.isEmpty() || floors.contains(a.getFloor()))
                .filter(a -> sun == null || a.getSun() == sun)
                .filter(a -> county == null || county.equalsIgnoreCase(a.getProject().getCounty()))
                .filter(a -> municipality == null || municipality.equalsIgnoreCase(a.getProject().getMunicipality()))
                .map(ApartmentDto::from)
                .toList();
    }

    public ApartmentDto findById(Long id){
        Apartment apartment = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "APARTMENT_NOT_FOUND"));
        return ApartmentDto.from(apartment);
    }
}
