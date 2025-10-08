//Math.floor runder ned til nærmeste heltal
//Math.random vælger et random tal mellem 0 og mindre end 1
//Så et lav tal ganges med antal sider (6) og der lægges 1 til

var dice = {
  sides: 6,
  roll: function () {
    var randomNumber = Math.floor(Math.random() * this.sides) + 1;
    return randomNumber;
  }
}

var dice1 = {
  sides: 6,
  roll: function () {
    var randomNumber2 = Math.floor(Math.random() * this.sides) + 1;
    return randomNumber;
  }
}

var dice2 = {
  sides: 6,
  roll: function () {
    var randomNumber2 = Math.floor(Math.random() * this.sides) + 1;
    return randomNumber;
  }
}

//Her printes til webstedet (index.html)

function printNumber(number) {
  var placeholder = document.getElementById('placeholder');
  placeholder.innerHTML = number;
}

//Dette er til knappen hvorledes man

var button = document.getElementById('placeholder');

button.onclick = function() {
  var result = dice.roll();
  printNumber(result);
};