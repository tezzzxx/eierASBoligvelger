package org.example.eieras.favorite;

import java.util.List;
import lombok.RequiredArgsConstructor;
import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.buyer.Buyer;
import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.ApiException;
import org.example.eieras.interest.Interest;
import org.example.eieras.interest.InterestRepo;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class FavoriteService{

    public static final int MAX_FAVORITES = 3;

    private final InterestRepo interestRepo;
    private final ApartmentRepo apartmentRepo;

    @Transactional(readOnly = true)
    public List<ApartmentDto> list(Buyer buyer){
        return interestRepo.findByBuyerOrderByCreatedAtAsc(buyer).stream()
                .map(interest -> ApartmentDto.from(interest.getApartment()))
                .toList();
    }

    @Transactional
    public List<ApartmentDto> add(Buyer buyer, Long apartmentId){
        Apartment apartment = findApartment(apartmentId);

        if(interestRepo.existsByBuyerAndApartment(buyer, apartment)){
            return list(buyer);
        }
        if (interestRepo.countByBuyer(buyer) >= MAX_FAVORITES){
            throw new ApiException(HttpStatus.CONFLICT, "MAX_FAVORITES_REACHED");
        }

        interestRepo.save(new Interest(buyer, apartment));
        return list(buyer);
    }

    @Transactional
    public List<ApartmentDto> remove(Buyer buyer, Long apartmentId){
        interestRepo.deleteByBuyerAndApartment(buyer, findApartment(apartmentId));
        return list(buyer);
    }

    private Apartment findApartment(Long apartmentId){
        return apartmentRepo.findById(apartmentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "APARTMENT_NOT_FOUND"));
    }
}