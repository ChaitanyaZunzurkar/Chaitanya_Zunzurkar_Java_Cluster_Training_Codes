package com.rbu.service;

import java.util.List;

import com.rbu.entity.Flight;

public interface FlightService {

    Flight save(Flight flight);
    Flight findByCode(String code);
    List<Flight> findAll();
    List<Flight> findByCarrier(String carrier);
    List<Flight> findBySource(String source);
    List<Flight> findByDestination(String destination);
    List<Flight> findByRoute(String source, String destination);
    List<Flight> findByCostRange(double minCost, double maxCost);

    void deleteByCode(String code);

}
