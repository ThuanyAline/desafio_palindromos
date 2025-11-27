# Desafio Palíndromos 🔄

## 📋 Linguagem Escolhida
**JavaScript (Node.js)**

## 🔗 Link do Repositório
https://github.com/ThuanyAline/desafio_palindromos.git

## 🧠 Lógica da Solução Final

A função `verificarPalindromo()` funciona em 3 etapas:

1. **Limpeza do texto:**
   - Converte tudo para minúsculas usando `.toLowerCase()`
   - Remove caracteres especiais e espaços usando regex `/[^a-z0-9]/g`
   - Mantém apenas letras e números

2. **Inversão:**
   - Usa `.split('')` para transformar string em array
   - Usa `.reverse()` para inverter o array
   - Usa `.join('')` para voltar para string

3. **Comparação:**
   - Compara texto limpo com texto invertido usando `===`
   - Retorna `true` se forem iguais, `false` caso contrário

### Exemplo de Execução:
```
Entrada: "A man a plan a canal Panama"
1. Limpa: "amanaplanacanalpanama"
2. Inverte: "amanaplanacanalpanama"
3. Compara: são iguais ✅
Resultado: true
```

## ⚡ Análise de Eficiência

**A solução é eficiente com strings grandes?**

**Versão Normal (`verificarPalindromo`):**
- ⏱️ Complexidade: O(n)
- 💾 Memória: O(n) - cria uma cópia da string invertida
- ✅ Boa para strings de até ~100.000 caracteres
- ❌ Para strings enormes (milhões de caracteres), usa muita memória

**Versão Otimizada (`verificarPalindromoOtimizado`):**
- ⏱️ Complexidade: O(n/2) - compara só até a metade
- 💾 Memória: O(1) - não cria cópias
- ✅ Melhor para strings muito grandes
- ✅ Para quando economia de memória

## 📸 Prints

### Versão Inicial
[Cole aqui o print da versão inicial]

### Versão Final
[Cole aqui o print da versão final]

## 💡 Aprendizados

- Como usar IA para identificar problemas no código
- Importância de tratar casos extremos (espaços, maiúsculas, pontuação)
- Diferença entre `==` e `===` em JavaScript
- Como usar regex para limpar strings
- Trade-off entre legibilidade e eficiência