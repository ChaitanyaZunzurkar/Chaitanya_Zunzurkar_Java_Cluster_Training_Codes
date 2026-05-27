package com.rbu.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rbu.entity.Flight;
import com.rbu.service.FlightService;

@WebMvcTest(FlightRestController.class)
class FlightRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper mapper;

    @MockitoBean
    private FlightService service;

    @Test
    void testSave() throws Exception {
        Flight flight = new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200);
        when(service.save(any(Flight.class))).thenReturn(flight);

        mockMvc.perform(post("/flight/save")
                .contentType(MediaType.APPLICATION_JSON)
                .content(mapper.writeValueAsString(flight)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("AI202"))
                .andExpect(jsonPath("$.carrier").value("Air India"));
    }

    @Test
    void testFindAll() throws Exception {
        when(service.findAll()).thenReturn(List.of(
                new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200),
                new Flight("IN404", "IndiGo", "Pune", "Delhi", 3900)));

        mockMvc.perform(get("/flight/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)));
    }

    @Test
    void testFindByCode() throws Exception {
        when(service.findByCode("AI202"))
                .thenReturn(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200));

        mockMvc.perform(get("/flight/code/AI202"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.destination").value("Delhi"));
    }

    @Test
    void testFindByCarrier() throws Exception {
        when(service.findByCarrier("Air India"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        mockMvc.perform(get("/flight/carrier/Air India"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void testFindBySource() throws Exception {
        when(service.findBySource("Mumbai"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        mockMvc.perform(get("/flight/source/Mumbai"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].source").value("Mumbai"));
    }

    @Test
    void testFindByDestination() throws Exception {
        when(service.findByDestination("Delhi"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        mockMvc.perform(get("/flight/destination/Delhi"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].destination").value("Delhi"));
    }

    @Test
    void testFindByRoute() throws Exception {
        when(service.findByRoute("Mumbai", "Delhi"))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        mockMvc.perform(get("/flight/route/Mumbai/Delhi"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].code").value("AI202"));
    }

    @Test
    void testFindByCostRange() throws Exception {
        when(service.findByCostRange(3000, 6000))
                .thenReturn(List.of(new Flight("AI202", "Air India", "Mumbai", "Delhi", 5200)));

        mockMvc.perform(get("/flight/cost/3000/6000"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void testDeleteByCode() throws Exception {
        doNothing().when(service).deleteByCode("AI202");

        mockMvc.perform(delete("/flight/delete/AI202"))
                .andExpect(status().isOk())
                .andExpect(content().string("Flight Deleted Successfully"));

        verify(service).deleteByCode("AI202");
    }
}
