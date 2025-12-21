
const Country = ({ countryData, setter }) => {
	return(
	<button onClick={()=>{
		console.log(countryData.name.common)
		setter(countryData.name.common)
	}}>
	<div>
		<span>
			<span>{countryData.flag}</span>
			<span>{countryData.name.common}</span>
		</span>
	</div>
	<div>
		<div>Region: {countryData.region}</div>
		<div>Capital: {countryData.capital}</div>
		<div>Area: {countryData.area}</div>
		<div>Population: {countryData.population}</div>	
	</div>
	</button>
	)
}

export default Country
