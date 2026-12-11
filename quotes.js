const quoteText= document.querySelector("#quote-text");
const quoteAuthor= document.querySelector("#quote-author");
const quoteBtn= document.querySelector("#new-quote-btn");
async function fetchQuote(){
    quoteText.textContent="wisdom loading";
    quoteAuthor.textContent="";
try {
    const response= await fetch("https://dummyjson.com/quotes/random");
    const data= await response.json();
    quoteText.style.color="black";
    quoteText.textContent=`"${data.quote}"`;
    quoteAuthor.textContent=`-${data.author}`;
} catch(error){
    quoteText.textContent = "Oops! Could not load a quote. Check your internet connection.";
    quoteText.style.color = "red";
    console.log("Error details:", error);
}
}
quoteBtn.addEventListener("click",fetchQuote);