 document.getElementById("searchBtn").addEventListener("click", function(){
   const countryInput = document.getElementById("countryInput").value.trim()


   if(countryInput.length === 0){
    alert("PLEASE ENTER A COUNTRY NAME")
   }

   fetch("https://restcountries.com/v3.1/name/" + countryInput)
   .then(function(response){
       return response.json()
   })
     .then(function(data){
    // console.log(data)

    const country = data.find(function (c){
    //  console.log(c.name.common.toLowerCase() === countryInput.toLowerCase())


return c.name.common.toLowerCase() === countryInput.toLowerCase()

if(country){
  throw new Error("COUNTRY NOT FOUND")
}





    })

    console.log(country)

    document.getElementById("countryName").textContent = country.name.common
    document.getElementById("countryFlag").src = country.flags.png
    document.getElementById("capital").textContent = country.capital
    document.getElementById("population").textContent = country.population.toLocaleString()
    document.getElementById("currency").textContent = country.currencies ? Object.values(country.currencies)[0].name :"NA"
     document.getElementById("language").textContent = country.languages ? Object.values(country.languages):"NA"
    document.getElementById("continent").textContent = country.continents




    document.getElementById("countryInfo").classList.remove("hide")
     document.getElementById("errorMessage").classList.add("hide")




   })
   .catch(function(){
    document.getElementById("countryInfo").classList.add("hide")
     document.getElementById("errorMessage").classList.remove("hide")

   })


 })