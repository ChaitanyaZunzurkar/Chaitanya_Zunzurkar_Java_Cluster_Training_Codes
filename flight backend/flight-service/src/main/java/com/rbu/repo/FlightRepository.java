package com.rbu.repo;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.rbu.entity.Flight;

public interface FlightRepository extends JpaRepository<Flight, String> {
    List<Flight> findByCarrier(String carrier);

    List<Flight> findBySource(String source);

    List<Flight> findByDestination(String destination);
    List<Flight> findBySourceAndDestination(String source, String destination);
    List<Flight> findByCostBetween(double minCost, double maxCost);
}
