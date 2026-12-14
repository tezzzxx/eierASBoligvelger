package org.example.eieras.ranking;

import java.security.SecureRandom;
import org.springframework.stereotype.Component;

@Component
public class ReceiptReferenceGenerator {

    private static final String LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ";
    private static final SecureRandom random = new SecureRandom();

    public String generate() {
        char letter = LETTERS.charAt(random.nextInt(LETTERS.length()));
        int number = random.nextInt(100000);
        return String.format("%c%05d", letter, number);
    }
}