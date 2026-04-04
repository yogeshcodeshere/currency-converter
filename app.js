const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies/usd.json";


const dropdown = document.querySelectorAll(".dropdown select");

const btn = document.querySelector("form button")

const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");

const msg = document.querySelector(".msg")


for (let select of dropdown){
    for(currcode in countryList){
        let newoption = document.createElement("option")
        newoption.innerText = currcode
        newoption.value = currcode
        select.append(newoption)
        if (select.name === "from" && currcode === "USD"){
              newoption.selected = "selected";  
        }
        else if (select.name === "to" && currcode === "INR"){
              newoption.selected = "selected";  
        }
    }

    select.addEventListener("change", (evt) => {
        updateflag(evt.target)
      
    }
    )
}

const updateflag = (element) => {
    let currcode = element.value;
    let countryCode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`

    let img = element.parentElement.querySelector("img")
    img.src = newsrc
  
}




btn.addEventListener("click", async (evt) => {
  evt.preventDefault()
  let amount = document.querySelector(".amount input")
  let amtval = amount.value
  if (amtval === "" || amtval < 1){
    amtval = 1;
    amount.value = 1;
  }

  console.log(fromcurr.value, tocurr.value);
  
  const url = `https://latest.currency-api.pages.dev/v1/currencies/${fromcurr.value.toLowerCase()}.json`
  let response = await fetch(url)
  let data = await response.json()
  let fv = fromcurr.value.toLowerCase()
  let tv = tocurr.value.toLowerCase()
  let rate = data[fv][tv];
  let finalamt = amtval * rate
  
  msg.innerText = `${amtval} ${fromcurr.value} = ${finalamt} ${tocurr.value}`
  
}
)
