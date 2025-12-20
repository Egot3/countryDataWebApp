import { useEffect } from 'react'
import axios from "axios"
import { Country } from "../App"
import { CountryEXPANDED } from "../components/CountryExpanded"

interface Country_EXPANDED extends Country{
	independent: boolean
	unionMember: boolean
	subregion: string
	landlocked: bool
	latlng: number[]
	borders: string[]
}
//Independent bool       `json:"independent"`
//UnionMember bool       `json:"unMember"`
//Subregion   string     `json:"subregion"`
//Landlocked  bool       `json:"landlocked"`
//Latlng      [2]float64 `json:"latlng"`
//Borders     []string   `json:"borders"`

const SingleCountryInfo = (countryName) => {
	const [countryDataEXPANDED, setCountryDataExpanded] = useState<Country_EXPANDED>()

	useEffect(()=>{
		const fetchResponse = async () => {
			const response = await axios.get<Country[]>(`http://localhost:8080/countries/${countryName}`)	
			setCountryDataEXPANDED(response.data)
		}	

		fetchResponse()
	},[])
	return(
		<CountryEXPANDED countryData=countryDataEXPANDED/>
	)
}

export SingleCountryInfo
