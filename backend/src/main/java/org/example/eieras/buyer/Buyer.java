package org.example.eieras.buyer;

import jakarta.persistence.*;
import java.time.Instant;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.example.eieras.buyer.enums.Role;
import org.example.eieras.common.Sun;

@Entity
@Table(name = "buyer")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Buyer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "buyer_id")
    private Long buyerId;

    @Column(name = "bankid_subject", nullable = false, unique = true, length = 100)
    private String bankidSubject;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(name = "queue_position", unique = true)
    private Integer queuePosition;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Role role = Role.BUYER;

    @Column(name = "filter_max_price")
    private Long filterMaxPrice;

    @Column(name = "filter_min_rooms")
    private Integer filterMinRooms;

    @Column(name = "filter_floors", length = 50)
    private String filterFloors;

    @Enumerated(EnumType.STRING)
    @Column(name = "filter_sun", length = 10)
    private Sun filterSun;

    @Column(name = "submitted_at")
    private Instant submittedAt;

    @Column(name = "receipt_reference", unique = true, length = 50)
    private String receiptReference;

    public Buyer (String bankidSubject, String firstName, String lastName){
        this.bankidSubject = bankidSubject;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    public static Buyer admin(String bankidSubject, String firstName, String lastName){
        Buyer admin = new Buyer(bankidSubject, firstName, lastName);
        admin.role = Role.ADMIN;
        return admin;
    }

    public void saveFilters(Long maxPrice, Integer minRooms, String floors, Sun sun) {
        this.filterMaxPrice = maxPrice;
        this.filterMinRooms = minRooms;
        this.filterFloors = floors;
        this.filterSun = sun;
    }

    public void markSubmitted(String reference) {
        this.submittedAt = Instant.now();
        this.receiptReference = reference;
    }

    public String getFullName(){
        return firstName + " " + lastName;
    }

}