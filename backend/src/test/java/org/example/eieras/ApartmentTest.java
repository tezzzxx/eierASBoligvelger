package org.example.eieras;

import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.enums.ApartmentStatus;
import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.Sun;
import org.example.eieras.project.Project;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ApartmentDtoTest {
    private Apartment  apartment;

    @BeforeEach
    void setup (){
        apartment = new Apartment();

        apartment.setApartmentId(1L);
        apartment.setUnitNumber("A101");
        apartment.setPrice(3000000L);
        apartment.setMarketPrice(3500000L);
        apartment.setSizeSqm(60.0);
        apartment.setRooms(3);
        apartment.setFloor(2);
        apartment.setSun(Sun.values()[0]);
        apartment.setStatus(ApartmentStatus.values()[0]);
        apartment.setProject(mock(Project.class));
    }
    @Test
    void shouldCalculateSavings(){
        ApartmentDto dto = ApartmentDto.from(apartment);

        assertEquals(500000L, dto.savings());
    }
@Test
    void shouldCalculatePricePerSqm() {
        ApartmentDto dto = ApartmentDto.from(apartment);

        assertEquals(50000L, dto.pricePerSqm());
}
@Test
    void shouldRoundPricePerSqm() {
        apartment.setSizeSqm(57.0);

    ApartmentDto dto = ApartmentDto.from(apartment);

    assertEquals(52632L, dto.pricePerSqm());
}
    }
