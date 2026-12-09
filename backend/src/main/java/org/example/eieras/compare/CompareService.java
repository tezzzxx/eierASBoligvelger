package org.example.eieras.compare;

import java.util.LinkedHashMap;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.example.eieras.common.ApartmentDto;
import org.example.eieras.apartment.ApartmentRepo;
import org.example.eieras.common.ApiException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static java.nio.file.Files.find;

@Service
@RequiredArgsConstructor
public class CompareService {

    private final ApartmentRepo apartmentRepo;

    @Transactional(readOnly = true)
    public CompareResponse compare(Long aId, Long bId) {
        if (aId.equals(bId)){
            throw new ApiException(HttpStatus.BAD_REQUEST, "COMPARE_SAME_APARTMENT");
        }
        ApartmentDto a = find(aId);
        ApartmentDto b = find(bId);

        Map<String, Long> best = new LinkedHashMap<>();
        best.put("price", lowest(a.price(), b.price(), aId, bId));
        best.put("pricePerSqm", lowest(a.pricePerSqm(), b.pricePerSqm(), aId, bId));
        best.put("savings", highest(a.savings(), b.savings(), aId, bId));
        best.put("sizeSqm", highest(a.sizeSqm(), b.sizeSqm(), aId, bId));
        best.put("rooms", highest(a.rooms(), b.rooms(), aId, bId));
        best.put("floor", highest(a.floor(), b.floor(), aId, bId));

        return new CompareResponse(a, b, best);
    }

    private ApartmentDto find(Long id) {
        return apartmentRepo.findById(id)
                .map(ApartmentDto::from)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "APARTMENT_NOT_FOUND"));
    }

    private static Long highest(double x, double y, Long aId, Long bId) {
        if (x > y) return aId;
        if (y > x) return bId;
        return null;
    }

    private static Long lowest(double x, double y, Long aId, Long bId) {
        return highest(-x, -y, aId, bId);
    }
}



