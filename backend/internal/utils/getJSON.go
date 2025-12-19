package utils

import (
	"encoding/json"
	"fmt"
	"net/http"
)

type Country struct {
	Name       map[string]any `json:"name"`
	Capital    []string       `json:"capital"`
	Region     string         `json:"region"`
	Population int            `json:"population"`
	Area       float64        `json:"area"`
	Flag       string         `json:"flag"` //батарейки включены
} //~3 минуты. Босс, я устал

type Country_EXPANDED struct {
	Country                //полиморфизм, ты ли это?
	Independent bool       `json:"independent"`
	UnionMember bool       `json:"unMember"`
	Subregion   string     `json:"subregion"`
	Landlocked  bool       `json:"landlocked"`
	Latlng      [2]float64 `json:"latlng"`
	Borders     []string   `json:"borders"` //а вот с эти можно и подурачиться(но времени нет :( )
}

func GetJSON(path string) ([]Country, error) { //0.5 секунд на локале
	response, err := http.Get(path)
	if err != nil {
		return nil, fmt.Errorf("error during data fetching: %v", err.Error())
	}
	defer response.Body.Close() //важная вещь (как-то раз я забыл эту строку, но с бд...)

	if response.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("got not a 200 status while fetching: %v", response.StatusCode)
	}

	var countries []Country
	decoder := json.NewDecoder(response.Body)
	err = decoder.Decode(&countries)
	if err != nil {
		return nil, fmt.Errorf("failed to parce json: %v", err.Error())
	}

	return countries, nil
}

func GetEXPANDEDJSON(path string) ([]Country_EXPANDED, error) { //В go нет оверрайдов, позор
	response, err := http.Get(path)
	if err != nil {
		return nil, fmt.Errorf("error during data fetching: %v", err.Error())
	}
	defer response.Body.Close()

	if response.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("got not a 200 status while fetching: %v", response.StatusCode)
	}

	var countries []Country_EXPANDED
	decoder := json.NewDecoder(response.Body)
	err = decoder.Decode(&countries)
	if err != nil {
		return nil, fmt.Errorf("failed to parce json: %v", err.Error())
	}

	return countries, nil
}
