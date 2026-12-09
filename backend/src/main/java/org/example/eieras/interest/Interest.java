package org.example.eieras.interest;

import jakarta.persistence.*;
import java.time.Instant;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.example.eieras.apartment.Apartment;
import org.example.eieras.buyer.Buyer;

@Entity
@Table(name = "interest",
        uniqueConstraints = @UniqueConstraint(columnNames = {"buyer_id", "apartment_id"}))

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Interest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "interest_id")
    private Long interestId;

    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    @JoinColumn(name = "buyer_id")
    private Buyer buyer;

    @ManyToOne(optional = false)
    @JoinColumn(name = "apartment_id")
    private Apartment apartment;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "rank_position")
    private Integer rankPosition;

    public Interest(Buyer buyer, Apartment apartment) {
        this.buyer = buyer;
        this.apartment = apartment;
        this.createdAt = Instant.now();
    }

    public void setRankPosition(Integer rankPosition){
        this.rankPosition = rankPosition;
    }
}