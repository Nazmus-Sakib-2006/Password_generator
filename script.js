const passwordCharacters = [
  // Uppercase
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  // Lowercase
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
  'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
  // Numbers
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  // Special Characters/Symbols
  '!', '@', '#', '$', '%', '^', '&', '*', '(', ')',
  '-', '_', '+', '=', '[', ']', '{', '}', '|', '\\',
  ':', ';', '"', '\'', '<', '>', ',', '.', '?', '/'
];

let passwordEl1 = document.getElementById("password-1")
let passwordEl2 = document.getElementById("password-2")

function generatePassword(){
    let randomPassword1 = ""
    let randomPassword2 = ""
    for(let i = 0; i < 15; i++){
        let randomCharacter = passwordCharacters[Math.floor(Math.random()*passwordCharacters.length)];
        randomPassword1 += randomCharacter;
    }

    for(let i = 0; i < 15; i++){
        let randomCharacter = passwordCharacters[Math.floor(Math.random()*passwordCharacters.length)];
        randomPassword2 += randomCharacter;
    }

    passwordEl1.textContent = randomPassword1;
    passwordEl2.textContent = randomPassword2;

}