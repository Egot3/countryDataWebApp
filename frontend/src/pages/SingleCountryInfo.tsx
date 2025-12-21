import { useEffect, useState } from 'react'
import axios from "axios"
import CountryEXPANDED from "../components/CountryEXPANDED.tsx"
import type { Country_EXPANDED } from "../types/Country_EXPANDED.ts"


const SingleCountryInfo = ({ countryName, setter }) => {
	const [countryDataEXPANDED, setCountryDataEXPANDED] = useState<Country_EXPANDED>()

	useEffect(()=>{
		const fetchResponse = async () => {
			console.log(countryName)
			const response = await axios.get<Country[]>(`http://localhost:8080/countries/${countryName}`)	
			setCountryDataEXPANDED(response.data)
		}	

		fetchResponse()
	},[])
	return(
		<>
		{!!countryDataEXPANDED && <CountryEXPANDED countryData={countryDataEXPANDED} setter={setter}/>}
		</>
	)
}

export default SingleCountryInfo
