//inverser une chaine de caractere
function reverseString(str) {
    return str.split('').reverse().join('');
}

//nombre de caracteres
function countCharacters(str) {
    return str.length;
}

// mettre en majuscule la premiere lettre de chaque mot
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}