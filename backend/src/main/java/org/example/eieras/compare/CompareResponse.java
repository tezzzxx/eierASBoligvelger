package org.example.eieras.compare;

import java.util.Map;
import org.example.eieras.common.ApartmentDto;

public record CompareResponse(ApartmentDto a, ApartmentDto b, Map<String, Long> best) {

}
