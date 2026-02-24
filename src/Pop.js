
const lagretTekst = [];
lagretTekst.push("hei", "hade", "god morgen");

const inputTekst = document.getElementById("inputTekst");
const buttonPush = document.getElementById("push");
const hentetTekst = document.getElementById("hentetTekst");
const buttonPop = document.getElementById("pop");

buttonPush.addEventListener("click", pushToStable);
buttonPop.addEventListener("click", getFromStable);

function pushToStable(){
    const tekst = inputTekst.value
    lagretTekst.push(tekst);
    inputTekst.value = "";
    console.log(lagretTekst);
}

function getFromStable(){
    const fjernetTekst = lagretTekst.pop();
    hentetTekst.textContent = fjernetTekst;
    console.log(lagretTekst);

}
