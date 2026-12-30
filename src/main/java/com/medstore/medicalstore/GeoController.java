package com.medstore.medicalstore;

import java.util.List;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Used by the dashboard forms. Only logged-in users can reach /api/** (see SecurityConfig).
// POST saves a row. If the ID is missing, the next ID is generated here.
// If the ID is already there, that row is updated.
@RestController
@RequestMapping("/api")
public class GeoController {

    private final CountryRepository countries;
    private final StateRepository states;
    private final DistrictRepository districts;
    private final CityRepository cities;

    public GeoController(CountryRepository countries, StateRepository states,
                         DistrictRepository districts, CityRepository cities) {
        this.countries = countries;
        this.states = states;
        this.districts = districts;
        this.cities = cities;
    }

    @GetMapping("/countries")
    public List<Country> listCountries() { return countries.findAll(); }

    @PostMapping("/countries")
    public Country saveCountry(@RequestBody Country country) {
        if (country.getCountryId() == null) {
            int next = countries.findAll().stream()
                    .mapToInt(Country::getCountryId).max().orElse(0) + 1;
            country.setCountryId(next);
        }
        return countries.save(country);
    }

    @DeleteMapping("/countries/{id}")
    public void deleteCountry(@PathVariable Integer id) { countries.deleteById(id); }

    @GetMapping("/states")
    public List<State> listStates() { return states.findAll(); }

    @PostMapping("/states")
    public State saveState(@RequestBody State state) {
        if (state.getStateId() == null) {
            int next = states.findAll().stream()
                    .mapToInt(State::getStateId).max().orElse(0) + 1;
            state.setStateId(next);
        }
        return states.save(state);
    }

    @DeleteMapping("/states/{id}")
    public void deleteState(@PathVariable Integer id) { states.deleteById(id); }

    @GetMapping("/districts")
    public List<District> listDistricts() { return districts.findAll(); }

    @PostMapping("/districts")
    public District saveDistrict(@RequestBody District district) {
        if (district.getDistrictId() == null) {
            int next = districts.findAll().stream()
                    .mapToInt(District::getDistrictId).max().orElse(0) + 1;
            district.setDistrictId(next);
        }
        return districts.save(district);
    }

    @DeleteMapping("/districts/{id}")
    public void deleteDistrict(@PathVariable Integer id) { districts.deleteById(id); }

    @GetMapping("/cities")
    public List<City> listCities() { return cities.findAll(); }

    @PostMapping("/cities")
    public City saveCity(@RequestBody City city) {
        if (city.getCitiesId() == null || city.getCitiesId().isBlank()) {
            // Codes look like C001, C002 ... The next code is one more than the highest number used.
            int next = cities.findAll().stream()
                    .map(City::getCitiesId)
                    .filter(id -> id != null && id.matches("C\\d+"))
                    .mapToInt(id -> Integer.parseInt(id.substring(1)))
                    .max().orElse(0) + 1;
            city.setCitiesId(String.format("C%03d", next));
        }
        return cities.save(city);
    }

    @DeleteMapping("/cities/{id}")
    public void deleteCity(@PathVariable String id) { cities.deleteById(id); }
}
