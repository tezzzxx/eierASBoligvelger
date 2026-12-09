package org.example.eieras.common;

import org.example.eieras.apartment.Apartment;
import org.example.eieras.apartment.enums.ApartmentStatus;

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
        int sunFromHour,
        int sunToHour,
        boolean morningSun,
        boolean eveningSun,
        String view,
        ApartmentStatus status,
        String county,
        String municipality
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
                apartment.getSun().getFromHour(),
                apartment.getSun().getToHour(),
                apartment.getSun().hasMorningSun(),
                apartment.getSun().hasEveningSun(),
                apartment.getView(),
                apartment.getStatus(),
                apartment.getProject().getCounty(),
                apartment.getProject().getMunicipality()
        );
    }
}
