package com.rbu.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class FlightTest {

    @Test
    void testParameterizedConstructorAndGetters() {
        Flight flight = new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200);

        assertEquals("AI202", flight.getCode());
        assertEquals("Air India", flight.getCarrier());
        assertEquals("Mumbai", flight.getSource());
        assertEquals("Delhi", flight.getDestination());
        assertEquals(5200, flight.getCost());
    }

    @Test
    void testSetters() {
        Flight flight = new Flight();

        flight.setCode("IN303");
        flight.setCarrier("IndiGo");
        flight.setSource("Pune");
        flight.setDestination("Bengaluru");
        flight.setCost(4100);

        assertEquals("IN303", flight.getCode());
        assertEquals("IndiGo", flight.getCarrier());
        assertEquals("Pune", flight.getSource());
        assertEquals("Bengaluru", flight.getDestination());
        assertEquals(4100, flight.getCost());
    }
}
