package org.example.eieras.apartment;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.example.eieras.apartment.enums.ApartmentStatus;
import org.example.eieras.common.Sun;
import org.example.eieras.project.Project;

@Entity
@Table(
        name = "apartment",
        uniqueConstraints = @UniqueConstraint(columnNames = {"project_id", "unit_number"})
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Apartment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long apartmentId;

    @Column(nullable = false)
    private long price;

    @Column(nullable = false)
    private long marketPrice;

    @Column(nullable = false)
    private double sizeSqm;

    @Column(nullable = false)
    private int rooms;

    @Column(nullable = false)
    private int floor;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Sun sun;

    private String view;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApartmentStatus status;

    @ManyToOne(optional = false)
    @JoinColumn(name = "project_id")
    private Project project;

    @Column(nullable = false)
    private String unitNumber;
}