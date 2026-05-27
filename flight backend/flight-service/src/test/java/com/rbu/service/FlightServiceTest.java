package com.rbu.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.rbu.entity.Flight;
import com.rbu.repo.FlightRepository;

@ExtendWith(MockitoExtension.class)
class FlightServiceTest {

    @Mock
    private FlightRepository repo;

    @InjectMocks
    private FlightServiceImpl service;

    @Test
    void testSave() {
        Flight flight = new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200);
        when(repo.save(flight)).thenReturn(flight);

        Flight savedFlight = service.save(flight);

        assertEquals("AI202", savedFlight.getCode());
        verify(repo).save(flight);
    }

    @Test
    void testFindByCode() {
        Flight flight = new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200);
        when(repo.findById("AI202")).thenReturn(Optional.of(flight));

        Flight result = service.findByCode("AI202");

        assertEquals("Air India", result.getCarrier());
    }

    @Test
    void testFindByCodeReturnsNullWhenMissing() {
        when(repo.findById("XX000")).thenReturn(Optional.empty());

        Flight result = service.findByCode("XX000");

        assertNull(result);
    }

    @Test
    void testFindAll() {
        when(repo.findAll()).thenReturn(List.of(
                new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200),
                new Flight("IN404", "IndiGo", "Pune", "Delhi", 3900)));

        List<Flight> flights = service.findAll();

        assertEquals(2, flights.size());
    }

    @Test
    void testFindByCarrier() {
        when(repo.findByCarrier("Air India"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        List<Flight> flights = service.findByCarrier("Air India");

        assertEquals(1, flights.size());
    }

    @Test
    void testFindBySource() {
        when(repo.findBySource("Mumbai"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        List<Flight> flights = service.findBySource("Mumbai");

        assertEquals("Mumbai", flights.get(0).getSource());
    }

    @Test
    void testFindByDestination() {
        when(repo.findByDestination("Delhi"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        List<Flight> flights = service.findByDestination("Delhi");

        assertEquals("Delhi", flights.get(0).getDestination());
    }

    @Test
    void testFindByRoute() {
        when(repo.findBySourceAndDestination("Mumbai", "Delhi"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        List<Flight> flights = service.findByRoute("Mumbai", "Delhi");

        assertEquals("AI202", flights.get(0).getCode());
    }

    @Test
    void testFindByCostRange() {
        when(repo.findByCostBetween(3000, 6000))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        List<Flight> flights = service.findByCostRange(3000, 6000);

        assertEquals(1, flights.size());
    }

    @Test
    void testDeleteByCode() {
        service.deleteByCode("AI202");

        verify(repo).deleteById("AI202");
    }
}
