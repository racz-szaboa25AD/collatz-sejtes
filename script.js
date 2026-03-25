function collatz() {

  
  console.clear();


 
  var n = Math.abs(parseInt(document.getElementById("szam").value));

 
  var i = 0;
  

  while (n != 1) {
    if ((n % 2) == 0) {
      n = n / 2;
    } else {
      n = 3 * n + 1;
    }
    i++;
    console.log(n);
  }

  document.getElementById("result").innerHTML = i + " eséllyel futódott le.";
}

