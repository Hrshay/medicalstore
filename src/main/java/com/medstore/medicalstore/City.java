package com.medstore.medicalstore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "cities")
public class City {

    @Id
    @Column(name = "cities_id")
    private String citiesId;

    @Column(name = "city_name")
    private String cityName;

    @Column(name = "district_id")
    private Integer districtId;

    public String getCitiesId() { return citiesId; }
    public void setCitiesId(String citiesId) { this.citiesId = citiesId; }
    public String getCityName() { return cityName; }
    public void setCityName(String cityName) { this.cityName = cityName; }
    public Integer getDistrictId() { return districtId; }
    public void setDistrictId(Integer districtId) { this.districtId = districtId; }
}
