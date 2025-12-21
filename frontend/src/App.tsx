import { useState, useEffect } from 'react'
import axios from 'axios'
import CountriesCards from "./pages/CountriesCards"
import SingleCountryInfo from "./pages/SingleCountryInfo.tsx"
import { type Country } from "./types/Country"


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
    <div style={{height:"100vh", width:"99.5vw"}}>
    	{!!countryChosen && <SingleCountryInfo countryName={countryChosen} setter={setCountryChosen}/>}
	<CountriesCards countriesData={countriesData} setter={setCountryChosen}/>
    </div>
  )
}

export default App
