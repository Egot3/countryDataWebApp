import { useState, useEffect } from 'react'
import axios from 'axios'
import CountriesCards from "./pages/CountriesCards"

export interface Country{
	name: Record<string, any>
	capital: string[]//в go наоборот
	region: string
	population: number
	area: number
	flag: string
}

function App() {
  const [countriesData, setCountriesData] = useState<Country[]>([])
  const [countryChosen, setCountryChosen] = useState<string>("")
	

	useEffect(()=>{
		const fetchResponse = async () => {
			const response = await axios.get<Country[]>("http://localhost:8080/countries")	
			setCountriesData(response.data)
		}	

		fetchResponse()
	},[])

  return (
    <>
    	{!!countryChosen && <SingleCountryInfo countryName={countryChosen}/>}
	<CountriesCards countriesData={countriesData} setter={setCountryChosen}/>
    </>
  )
}

export default App

