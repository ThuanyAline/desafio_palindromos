# Melhorias Sugeridas pela IA

## Versão Inicial - Problemas Identificados

1. **Não trata maiúsculas/minúsculas**
   - Problema: "Ana" retorna false, mas deveria ser true
   - Solução sugerida: Converter tudo para minúsculas antes de comparar

2. **Não remove espaços**
   - Problema: "ovo ovo" não é reconhecido como palíndromo
   - Solução sugerida: Remover espaços da string

3. **Não trata caracteres especiais**
   - Problema: Pontuação interfere na verificação
   - Solução sugerida: Remover caracteres não-alfanuméricos

4. **Uso de == ao invés de ===**
   - Problema: Comparação não estrita pode causar bugs
   - Solução sugerida: Usar === sempre

5. **Ineficiência com strings grandes**
   - Problema: Inverte a string completa desnecessariamente
   - Solução sugerida: Comparar apenas até a metade

## Decisões

- ✅ Vou aplicar: tratamento de maiúsculas/minúsculas
- ✅ Vou aplicar: remoção de espaços e caracteres especiais
- ✅ Vou aplicar: usar === ao invés de ==
- ⚠️ Talvez aplicar: otimização (comparar só metade)