// palindromo.js - VERSÃO INICIAL

function verificarPalindromo(texto) {
    // Tentativa inicial - pode ter erros!
    let textoInvertido = "";
    
    // Tentando inverter a string
    for (let i = texto.length - 1; i >= 0; i--) {
        textoInvertido = textoInvertido + texto[i];
    }
    
    // Comparando
    if (texto == textoInvertido) {
        return true;
    } else {
        return false;
    }
}

// Testes
console.log("Teste 'ana':", verificarPalindromo("ana"));
console.log("Teste 'casa':", verificarPalindromo("casa"));
console.log("Teste 'radar':", verificarPalindromo("radar"));
console.log("Teste '121':", verificarPalindromo("121"));