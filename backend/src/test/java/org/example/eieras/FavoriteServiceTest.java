package org.example.eieras;


import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.buyer.Buyer;
import org.example.eieras.favorite.FavoriteService;
import org.example.eieras.interest.Interest;
import org.example.eieras.interest.InterestRepo;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FavoriteServiceTest {
    @Mock
    private InterestRepo interestRepo;

    @Mock
    private ApartmentRepo apartmentRepo;

    @Mock
    private Buyer buyer;

    @Mock
    private Apartment apartment;

    @InjectMocks
    private FavoriteService favoriteService;

    private static final Long APARTMENT_ID = 1L;

    @Test
    void shouldAddFavorite() {
        when(apartmentRepo.findById(APARTMENT_ID))
                .thenReturn(Optional.of(apartment));

        when(interestRepo.existsByBuyerAndApartment(buyer, apartment))
                .thenReturn(false);
        favoriteService.add(buyer, APARTMENT_ID);

        verify(interestRepo).save(any(Interest.class));
    }


    @Test
    void shouldNotAddDuplicateFavorite() {
        when(apartmentRepo.findById(APARTMENT_ID))
                .thenReturn(Optional.of(apartment));
        when(interestRepo.existsByBuyerAndApartment(buyer, apartment))
                .thenReturn(true);

    favoriteService.add(buyer, APARTMENT_ID);
    verify(interestRepo, never()).save(any(Interest.class));


    }
}


