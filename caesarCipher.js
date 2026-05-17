function caesarCipher(str, shift) {
  // Handle shifts larger than 26 and negative shifts
  const n = ((shift % 26) + 26) % 26;

  return str.split('').map(char => {
    const code = char.charCodeAt(0);

    // Uppercase letters (A-Z: 65-90)
    if (code >= 65 && code <= 90) {
      return String.fromCharCode(((code - 65 + n) % 26) + 65);
    }
    
    // Lowercase letters (a-z: 97-122)
    if (code >= 97 && code <= 122) {
      return String.fromCharCode(((code - 97 + n) % 26) + 97);
    }

    // Keep other characters as they are
    return char;
  }).join('');
}

module.exports = caesarCipher;