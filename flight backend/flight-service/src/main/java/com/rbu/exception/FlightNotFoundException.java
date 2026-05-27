package com.rbu.exception;

public class FlightNotFoundException extends RuntimeException {

    public FlightNotFoundException(String code) {
        super("Flight not found with code: " + code);
    }
}
