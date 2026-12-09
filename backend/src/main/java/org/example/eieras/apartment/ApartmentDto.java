package org.example.eieras.apartment;

import org.example.eieras.apartment.enums.ApartmentStatus;
import org.example.eieras.common.Sun;

public record ApartmentDto (
        Long apartmentId,
        String unitNumber,
        long price,
        long marketPrice,
        long savings,
        long pricePerSqm,
        double sizeSqm,
        int rooms,
        int floor,
        Sun sun,
        String view,
        ApartmentStatus status
){

    public static ApartmentDto from (Apartment apartment){
        long savings = apartment.getMarketPrice() - apartment.getPrice();
        long pricePerSqm = Math.round(apartment.getPrice() / apartment.getSizeSqm());

        return new ApartmentDto(
                apartment.getApartmentId(),
                apartment.getUnitNumber(),
                apartment.getPrice(),
                apartment.getMarketPrice(),
                savings,
                pricePerSqm,
                apartment.getSizeSqm(),
                apartment.getRooms(),
                apartment.getFloor(),
                apartment.getSun(),
                apartment.getView(),
                apartment.getStatus()
        );
    }
}
