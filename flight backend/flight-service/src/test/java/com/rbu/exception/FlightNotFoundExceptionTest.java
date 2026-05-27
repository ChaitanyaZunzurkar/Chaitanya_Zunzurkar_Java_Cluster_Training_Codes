package com.rbu.exception;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class FlightNotFoundExceptionTest {

    @Test
    void testMessageContainsFlightCode() {
        FlightNotFoundException exception = new FlightNotFoundException("AI202");
        assertEquals("Flight not found with code: AI202", exception.getMessage());
    }
}
