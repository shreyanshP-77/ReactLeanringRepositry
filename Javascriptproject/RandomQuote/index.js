let quotes=["I think, therefore I am.","Be yourself; everyone else is already taken.","The journey of a thousand miles begins with one step.","All the world's a stage, and all the men and women merely players.","Doubt kills more dreams than failure ever will.","Genius is one percent inspiration and ninety-nine percent perspiration.","No problem can be solved from the same level of consciousness that created it.","The smallest act of kindness is worth more than the grandest intention.","Learn to appreciate the things you have before time forces you to appreciate the things you once had.","You can't blame gravity for falling in love.","If you don't like something, change it. If you can't change it, change your attitude."];
let n = quotes.length;
const quote = document.getElementById("rndQuote");
function generate(){
    const random = Math.floor(Math.random()*n);

    quote.innerText=quotes[random];
}
