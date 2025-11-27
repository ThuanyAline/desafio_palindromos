// palindromo.js - VERSÃO FINAL MELHORADA

/**
 * Verifica se uma string é um palíndromo
 * @param {string} texto - Texto a ser verificado
 * @returns {boolean} - true se for palíndromo, false caso contrário
 */
function verificarPalindromo(texto) {
    // Tratamento: converte para minúsculas e remove caracteres especiais
    let textoLimpo = texto
        .toLowerCase() // Converte para minúsculas
        .replace(/[^a-z0-9]/g, ''); // Remove tudo que não é letra ou número
    
    // Inverte a string
    let textoInvertido = textoLimpo.split('').reverse().join('');
    
    // Compara (usando === para comparação estrita)
    return textoLimpo === textoInvertido;
}

// ============================================
// TESTES COMPLETOS
// ============================================

console.log("=== STRINGS COMUNS ===");
console.log("'ana':", verificarPalindromo("ana")); // true
console.log("'radar':", verificarPalindromo("radar")); // true
console.log("'casa':", verificarPalindromo("casa")); // false

console.log("\n=== NÚMEROS ===");
console.log("'121':", verificarPalindromo("121")); // true
console.log("'12321':", verificarPalindromo("12321")); // true
console.log("'1234':", verificarPalindromo("1234")); // false

console.log("\n=== CASOS EXTREMOS ===");
console.log("'' (vazio):", verificarPalindromo("")); // true
console.log("'a' (um caractere):", verificarPalindromo("a")); // true
console.log("'Aba' (maiúsculas):", verificarPalindromo("Aba")); // true
console.log("'A man a plan a canal Panama':", 
    verificarPalindromo("A man a plan a canal Panama")); // true
console.log("'race car' (com espaço):", verificarPalindromo("race car")); // true
console.log("'hello world':", verificarPalindromo("hello world")); // false

// ============================================
// VERSÃO OTIMIZADA (para strings grandes)
// ============================================

/**
 * Versão otimizada que compara apenas até a metade
 * Mais eficiente para strings muito grandes
 */
function verificarPalindromoOtimizado(texto) {
    // Limpa o texto
    let textoLimpo = texto.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Compara apenas até a metade
    let inicio = 0;
    let fim = textoLimpo.length - 1;
    
    while (inicio < fim) {
        if (textoLimpo[inicio] !== textoLimpo[fim]) {
            return false; // Já encontrou diferença, não é palíndromo
        }
        inicio++;
        fim--;
    }
    
    return true; // Todas as comparações foram iguais
}

console.log("\n=== TESTE VERSÃO OTIMIZADA ===");
console.log("'radar':", verificarPalindromoOtimizado("radar"));
console.log("'A man a plan a canal Panama':", 
    verificarPalindromoOtimizado("A man a plan a canal Panama"));