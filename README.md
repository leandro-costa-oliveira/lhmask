# README #

Biblioteca com funções para formatação de dados.

### Formatos Suportados:

CEP: 12.123-000
CNPJ: 12.123.456/0001-00
CPF: 123.456.789-00
CPF/CNPJ: Retorna no CPF ou CNPJ de Acordo com o Tamanho da Entrada.
Conta Bancária: 1234-5

### Exemplos

```js
import { formatarCep } from 'lhmask';

console.log(formatarCep('12345000')); 

// logs: 12.345-000

```