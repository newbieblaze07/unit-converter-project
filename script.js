let inputEl = document.getElementById("input-value")
const inputBtn = document.getElementById("input-btn")
let lenEl = document.getElementById("len-convert")
let volEl=document.getElementById("volume-convert")
let massEl=document.getElementById("mass-convert")
let errorEl=document.getElementById("error-msg")

inputBtn.addEventListener("click", function () {
    if(inputEl.value>0){
        errorEl.innerText=""
    let metreCon = parseFloat(inputEl.value) * 3.281
    let feetCon = parseFloat(inputEl.value) * 0.3048
    lenEl.innerText = `20 metres = ${metreCon.toFixed(2)} feet | 20 feet = ${feetCon.toFixed(2)} metres`
    let litreCon = parseFloat(inputEl.value) * 0.2641729
    let gallonCon = parseFloat(inputEl.value) * 4.54609
    volEl.innerText = `20 litres = ${litreCon.toFixed(2)} gallons | 20 gallons = ${gallonCon.toFixed(2)} litres`
    let kiloCon = parseFloat(inputEl.value) * 2.204623
    let poundCon = parseFloat(inputEl.value) * 0.4535924
    massEl.innerText = `20 kilos = ${kiloCon.toFixed(2)} pounds | 20 pounds = ${gallonCon.toFixed(2)} kilos`
    }else{
        errorEl.innerText="Please enter the value to convert"
    }
})