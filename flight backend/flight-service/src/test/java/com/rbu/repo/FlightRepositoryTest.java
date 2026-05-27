package com.rbu.repo;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import com.rbu.entity.Flight;

@DataJpaTest
class FlightRepositoryTest {

    @Autowired
    private FlightRepository repo;

    @BeforeEach
    void setUp() {
        repo.deleteAll();
        repo.save(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200));
        repo.save(new Flight("AI303", "Air India", "Mumbai", "Chennai", 4300));
        repo.save(new Flight("IN404", "IndiGo", "Pune", "Delhi", 3900));
    }

    @Test
    void testFindByCarrier() {
        List<Flight> flights = repo.findByCarrier("Air India");

        assertEquals(2, flights.size());
    }

    @Test
    void testFindBySource() {
        List<Flight> flights = repo.findBySource("Mumbai");

        assertEquals(2, flights.size());
    }

    @Test
    void testFindByDestination() {
        List<Flight> flights = repo.findByDestination("Delhi");

        assertEquals(2, flights.size());
    }

    @Test
    void testFindBySourceAndDestination() {
        List<Flight> flights = repo.findBySourceAndDestination("Mumbai", "Delhi");

        assertEquals(1, flights.size());
        assertEquals("AI202", flights.get(0).getCode());
    }

    @Test
    void testFindByCostBetween() {
        List<Flight> flights = repo.findByCostBetween(4000, 5500);

        assertEquals(2, flights.size());
        assertTrue(flights.stream().allMatch(flight -> flight.getCost() >= 4000 && flight.getCost() <= 5500));
    }
}
