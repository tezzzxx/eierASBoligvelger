package org.example.eieras.favorite;

import org.example.eieras.apartment.Apartment;
import org.example.eieras.common.Sun;

public record FavoriteResponse(
        Long apartmentId,
        String unitNumber,
        long price,
        long marketPrice,
        long savings,
        double sizeSqm,
        int rooms,
        int floor,
        Sun sun,
        String view) {

    public static FavoriteResponse from(Apartment a) {
        return new FavoriteResponse(
                a.getApartmentId(),
                a.getUnitNumber(),
                a.getPrice(),
                a.getMarketPrice(),
                a.getMarketPrice() - a.getPrice(),
                a.getSizeSqm(), a.getRooms(),
                a.getFloor(),
                a.getSun(),
                a.getView());
    }
}
