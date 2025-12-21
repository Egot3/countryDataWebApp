import Country from "../components/Country"
import { useState } from "react"

const CountriesCards = ({ countriesData, setter }) => {
	const [filterType, setFilterType] = useState<string>("name")
	const [filterPattern, setFilterPattern] = useState<string>("")
	const [order, setOrder] = useState<string>("ASC")	//тот момент, когда понял, что не нужно это делать булом(нечитаемо потом)
	const [regionToFilter, setRegionToFilter] = useState<string>("dontUse")
	var allRegions = new Set() //чтобы не пересчитывать после ре-рендера
	countriesData.forEach((coutry)=>allRegions.add(coutry.region))

	return(
		<>
		<div>
		
		{filterType === "name" &&
		(<label>
			{"Sort by:"}
				 <input onChange={(event)=>setFilterPattern(event.target.value)}/>
		</label>)
		}

		</div>

		<div>
		<p>
			<label>
				{"Sorting order:"}
				<label>
				<input name={"orderType"} id={"ASCOrder"} value={"ASC"} type={"radio"} defaultChecked onChange={()=>setOrder("ASC")}/>
				Ascending
				</label>
				<label>
				<input name={"orderType"} id={"DESCOrder"} value={"DESC"} type={"radio"} onChange={()=>setOrder("DESC")}/>
				Descending
				</label>
			</label>
		</p>
		</div>

		<div>
		<label>
			{"Filter by:"}
			<select name="filterBy" onChange={(event)=>{
				setFilterType(event.target.value)
				event.target.value!="name" ? setFilterPattern("") : null
			}}>
				<option value="name" defaultValue>By name</option>
				<option value="population">By population</option>
				<option value="area">By area</option>
			</select>
		</label>
		<label>
			{"From region:"}
			<select name="chosenRegion" onChange={(event)=>setRegionToFilter(event.target.value)}>
				<option value="dontUse">Don't use</option>
				{Array.from(allRegions).map((region)=>{
					return <option value={region} key={region}>{region}</option>//это нужно приводить в array...
				})}
			</select>
		</label>
		</div>
		<div className={"cardHolder"}>
		{countriesData
			
			.sort((a,b)=>{
			switch (filterType){
			case "name":
				return order === "ASC"
			? a.name.common.localeCompare(b.name.common)//такое есть
			: b.name.common.localeCompare(a.name.common)
			
			case "population":
				
				return order === "ASC"
			? a.population - b.population
			: b.population - a.population
			

			case "area":
				return order === "ASC"
			? a.area - b.area
			: b.area - a.area
			}
			})
			.filter(country=>country.name.common.toLowerCase().includes(filterPattern.toLowerCase()))
			.filter(country => 
				(
				regionToFilter==="dontUse" ? true 
				: country.region===regionToFilter
				)
			       )
			
			.map((countryData)=>{
			
			return <Country countryData={countryData} setter={setter} key={countryData.name.common}/>
		})}
		</div>
		</>
	)
}

export default CountriesCards
