package org.example.eieras;

import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.apartment.ApartmentService;
import org.example.eieras.apartment.enums.ApartmentStatus;
import org.example.eieras.common.ApartmentDto;
import org.example.eieras.common.ApiException;
import org.example.eieras.common.Sun;
import org.example.eieras.project.Project;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ApartmentServiceTest {

    @Mock
    private ApartmentRepo apartmentRepo;

    @InjectMocks
    private ApartmentService apartmentService;

    private void givenApartments() {
        when(apartmentRepo.findAllByOrderByUnitNumberAsc()).thenReturn(List.of(
                apartment("101", 5_300_000, 2, 1, Sun.EVENING, "Oslo", "Oslo"),
                apartment("302", 7_640_000, 3, 3, Sun.ALL_DAY, "Oslo", "Oslo"),
                apartment("503", 8_440_000, 3, 5, Sun.MORNING, "Akershus", "Bærum")
        ));
    }

    @Test
    void noFiltersReturnsAll() {
        givenApartments();
        var result = apartmentService.findAll(null, null, null, null, null, null);
        assertThat(result).hasSize(3);
    }

    @Test
    void filtersOnMaxPrice() {
        givenApartments();
        var result = apartmentService.findAll(7_000_000L, null, null, null, null, null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("101");
    }

    @Test
    void maxPriceIncludesExactPrice() {
        givenApartments();
        var result = apartmentService.findAll(5_300_000L, null, null, null, null, null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("101");
    }

    @Test
    void filtersOnMinRooms() {
        givenApartments();
        var result = apartmentService.findAll(null, 3, null, null, null, null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("302", "503");
    }

    @Test
    void filtersOnFloors() {
        givenApartments();
        var result = apartmentService.findAll(null, null, List.of(1, 5), null, null, null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("101", "503");
    }

    @Test
    void emptyFloorListMeansNoFloorFilter() {
        givenApartments();
        var result = apartmentService.findAll(null, null, List.of(), null, null, null);
        assertThat(result).hasSize(3);
    }

    @Test
    void filtersOnSun() {
        givenApartments();
        var result = apartmentService.findAll(null, null, null, Sun.EVENING, null, null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("101");
    }

    @Test
    void filtersOnCountyIgnoringCase() {
        givenApartments();
        var result = apartmentService.findAll(null, null, null, null, "akershus", null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("503");
    }

    @Test
    void filtersOnMunicipality() {
        givenApartments();
        var result = apartmentService.findAll(null, null, null, null, null, "Oslo");
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("101", "302");
    }

    @Test
    void combinesFilters() {
        givenApartments();
        var result = apartmentService.findAll(8_000_000L, 3, null, null, "Oslo", null);
        assertThat(result).extracting(ApartmentDto::unitNumber).containsExactly("302");
    }

    @Test
    void returnsEmptyListWhenNothingMatches() {
        givenApartments();
        var result = apartmentService.findAll(1_000_000L, null, null, null, null, null);
        assertThat(result).isEmpty();
    }

    @Test
    void findByIdReturnsApartment() {
        when(apartmentRepo.findById(1L))
                .thenReturn(Optional.of(apartment("101", 5_300_000, 2, 1, Sun.EVENING, "Oslo", "Oslo")));

        var result = apartmentService.findById(1L);

        assertThat(result.unitNumber()).isEqualTo("101");
    }

    @Test
    void findByIdThrowsWhenNotFound() {
        when(apartmentRepo.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> apartmentService.findById(99L))
                .isInstanceOf(ApiException.class)
                .hasMessageContaining("APARTMENT_NOT_FOUND");
    }

    static Apartment apartment(String unitNumber, long price, int rooms, int floor,
                               Sun sun, String county, String municipality) {
        Project project = new Project();
        project.setName("Testprosjekt");
        project.setCounty(county);
        project.setMunicipality(municipality);

        Apartment apartment = new Apartment();
        apartment.setUnitNumber(unitNumber);
        apartment.setPrice(price);
        apartment.setMarketPrice(price + 1_000_000);
        apartment.setSizeSqm(50);
        apartment.setRooms(rooms);
        apartment.setFloor(floor);
        apartment.setSun(sun);
        apartment.setView("Park");
        apartment.setStatus(ApartmentStatus.AVAILABLE);
        apartment.setProject(project);
        return apartment;
    }
}
