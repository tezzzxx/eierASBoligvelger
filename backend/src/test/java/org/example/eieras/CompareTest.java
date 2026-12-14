package org.example.eieras;

import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.ApiException;
import org.example.eieras.compare.CompareService;
import org.example.eieras.compare.CompareResponse;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockedStatic;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CompareServiceTest {
    @Mock
    private ApartmentRepo apartmentRepo;

    @Mock
    private Apartment apartmentA;

    @Mock
    private Apartment apartmentB;

    @InjectMocks
    private CompareService compareService;

    private static final Long A_ID = 1L;
    private static final Long B_ID = 2L;

    @Test
    void shouldCompareTwoApartments() {
        when(apartmentRepo.findById(A_ID))
                .thenReturn(Optional.of(apartmentA));
        when(apartmentRepo.findById(B_ID))
                .thenReturn(Optional.of(apartmentB));

        ApartmentDto dtoA = mock(ApartmentDto.class);
        ApartmentDto dtoB = mock(ApartmentDto.class);

        try (MockedStatic<ApartmentDto> dtoMock =
                     mockStatic(ApartmentDto.class)) {

            dtoMock.when(() -> ApartmentDto.from(apartmentA))
                    .thenReturn(dtoA);

            dtoMock.when(() -> ApartmentDto.from(apartmentB))
                    .thenReturn(dtoB);

            CompareResponse response =
                    compareService.compare(A_ID, B_ID);
            assertNotNull(response);

            verify(apartmentRepo).findById(A_ID);
            verify(apartmentRepo).findById(B_ID);



        }

    }
@Test
void shouldNotCompareSameApartment() {
    assertThrows(ApiException.class,
            () -> compareService.compare(A_ID, A_ID));
    verifyNoInteractions(apartmentRepo);

}
@Test
    void shouldThrowExceptionWhenFirstApartmentDoesNotExist () {
        when(apartmentRepo.findById(A_ID))
                .thenReturn(Optional.empty());

        assertThrows(ApiException.class,
                () -> compareService.compare(A_ID, B_ID));

        verify(apartmentRepo, never()).findById(B_ID);
}
@Test
    void shouldThrowExceptionWhenSecondApartmentDoesNotExist() {
        when(apartmentRepo.findById(A_ID))
                .thenReturn(Optional.of(apartmentA));

    when(apartmentRepo.findById(B_ID))
            .thenReturn(Optional.empty());

        ApartmentDto dtoA = mock(ApartmentDto.class);

    try (MockedStatic<ApartmentDto> dtoMock =
                 mockStatic(ApartmentDto.class)) {

        dtoMock.when(() -> ApartmentDto.from(apartmentA))
                .thenReturn(dtoA);

        assertThrows(ApiException.class,
                () -> compareService.compare(A_ID, B_ID));

    }
}
    }
