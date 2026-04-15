var numberToFind = 0;
var attempts = 0;

function refresh() {
  // gera um numero aleatorio
    
  numberToFind = parseInt( Math.random() * 100)

  console.log(numberToFind)

}
refresh();

function verifyNumber() { 

    var bet = document.getElementById ('bet').value;

    if (bet > 100 || bet < 1)
    {
        alert("aposta invalida")
        return;
    }
    if(bet > numberToFind) 
    {
        attempts++;
        alert ("O numero para ser descoberto é menor")
    }
    else if (bet < numberToFind)
    {
        attempts++;
        alert ("O numero para ser descoberto é maior")
    }
    else
    {
        alert ("Parabens voce acertou o numero em " + attempts + " erros ")
    }

}
