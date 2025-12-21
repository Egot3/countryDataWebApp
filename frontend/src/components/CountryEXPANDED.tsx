

const CountryEXPANDED = ({ countryData, setter }) => {
	return(
		<div style={{position: "fixed", width: "100vw", height: "100vh", backgroundColor: "rgba(0,0,0,0.5)"}} onClick={()=>{	
			setter("")
		}}>
		<span style={{position: "fixed", width: 95+"vw", height: 40+"vh", transform: "translate(-50%, -50%)", left:"50%", top:"50%", borderRadius: "3rem"}} className={"EXPANDEDHolder"} onClick={(e)=>{
			e.stopPropagation() //не зря читал доки
		}}>
			<span className={"gutter"}>
				<div>
					<span><h3>{countryData.flag} {countryData.name.common}</h3></span>
				</div>
				<hr/>
				<div>
					Region: {countryData.region}
				</div>
				<div>
					Subregion: {countryData.subregion}
				</div>
				<hr/>
				<div>
					Area: {countryData.area}
				</div>
				<div>
					Population: {countryData.population}
				</div>
				<div>
					{(() => {
    						const humanPerSqrMetre = Math.trunc(countryData.population / countryData.area);
    						return (humanPerSqrMetre >= 0 && humanPerSqrMetre !== Infinity) 
      						? <div>Human per square kilometre: {humanPerSqrMetre}</div>
      						: null;
  })()}
				</div>
			</span>
			
			<span className={"ticket"}>
			<span>
				<h3>More information:</h3>
				<div>
					{countryData.independent ? "Independant!" : "Dependant"}	
				</div>
				<div>Borders:</div>
				<div style={{
					height: "10rem",
					overflowY: "auto",
					width: "4rem",	
				}}>
					 {!countryData.borders || countryData.borders.length === 0 
    					? "No one!" 
    					: countryData.borders.map((border) => 						(
						<div key={border}>{border}</div>
    				    	))
      				}
				</div>
			</span>
			<span>
				<div>{countryData.landlocked ? "No" : "Yes"} access to water!</div>
				<div>Is {countryData.unmember ? "" : "not"} a union member</div>
			</span>
			</span>
		</span>
		</div>
	)
}

export default CountryEXPANDED
