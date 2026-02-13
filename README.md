Aqui está o **README completo, estruturado e no mesmo padrão profissional dos anteriores**, pronto para colocar no seu GitHub 👇

---

# 🏢 Sistema de Portaria Inteligente – TechZone

## 📌 Sobre o Projeto

Este projeto foi desenvolvido como atividade prática para aplicar **arrays, operadores lógicos e estruturas condicionais em JavaScript**.

A proposta simula a criação de um protótipo para o sistema de portaria inteligente da empresa **TechZone**, onde o acesso ao prédio depende:

* ✅ Do nome do colaborador
* ✅ Do horário de chegada

O sistema funciona diretamente no navegador e não utiliza banco de dados real — apenas um **array simulando uma lista de usuários autorizados**.

---

# 🧠 Situação-Problema

A empresa **TechZone** precisa validar se um colaborador pode entrar no edifício.

O sistema deve:

1. Verificar se o nome está na lista de autorizados.
2. Verificar se o horário é antes das 22h.
3. Exibir uma mensagem informando se o acesso foi permitido ou negado.

---

# ⚙️ Regras de Negócio

### 🔹 1. Banco de Dados (Simulado)

O sistema possui um array com os nomes autorizados:

```javascript
let autorizados = ["Ana", "Carlos", "Marta", "João"];
```

---

### 🔹 2. Verificação de Identidade

* Se o nome estiver no array → acesso inicialmente permitido.
* Caso contrário → acesso negado.

---

### 🔹 3. Regra de Horário (Diferencial)

Mesmo que o usuário esteja autorizado:

* Só poderá entrar se o horário for **antes das 22h**.
* Caso seja 22h ou mais → acesso negado por horário.

---

# 🛠️ Tecnologias Utilizadas

* **JavaScript** – Lógica do sistema
* **Prompt()** – Entrada de dados
* **Console.log() / Alert()** – Exibição de resultados

---

# 💻 Estrutura Básica do Código

```javascript
let autorizados = ["Ana", "Carlos", "Marta", "João"];

let nomeUsuario = prompt("Digite seu nome:");
let horaAtual = Number(prompt("Digite a hora atual (0-23):"));

if (autorizados.includes(nomeUsuario)) {
    if (horaAtual < 22) {
        console.log("Acesso Permitido. Bem-vindo, " + nomeUsuario + "!");
    } else {
        console.log("Acesso Negado: Fora do horário permitido.");
    }
} else {
    console.log("Acesso Negado: Usuário não cadastrado.");
}
```

---

# 🧩 Conceitos Trabalhados

## 🔹 Arrays

Estrutura que permite armazenar múltiplos valores em uma única variável.

---

## 🔹 Método `.includes()`

Verifica se um valor existe dentro do array.

Exemplo:

```javascript
autorizados.includes(nomeUsuario)
```

Retorna:

* `true` se encontrar
* `false` se não encontrar

---

## 🔹 Operadores de Comparação

* `<` menor que
* `>=` maior ou igual

---

## 🔹 Operadores Lógicos

* `&&` (E lógico)

Exemplo alternativo usando operador lógico:

```javascript
if (autorizados.includes(nomeUsuario) && horaAtual < 22) {
    console.log("Acesso Permitido");
}
```

---

## 🔹 Estruturas Condicionais

* `if`
* `else`
* Condicionais aninhadas

Permitem aplicar regras mais complexas no sistema.

---

# 🎯 Objetivos de Aprendizagem

* Manipular dados dentro de um array
* Utilizar operadores de comparação para validar horários
* Aplicar operadores lógicos (`&&`)
* Trabalhar com condicionais encadeadas
* Desenvolver raciocínio lógico aplicado a situações reais

---

# 🚀 Como Executar o Projeto

1. Abra o VS Code.
2. Crie um arquivo chamado:

   ```
   portaria-techzone.html
   ```
3. Insira o código JavaScript dentro da tag `<script>`.
4. Salve o arquivo.
5. Abra no navegador.
6. Teste digitando:

   * Nome autorizado
   * Nome não autorizado
   * Horários antes e depois das 22h

---

# 📂 Estrutura do Projeto

```
📁 sistema-portaria-techzone
 ├── portaria-techzone.html
 └── README.md
```

---

# 📊 Exemplos de Resultado

| Nome   | Horário | Resultado                |
| ------ | ------- | ------------------------ |
| Ana    | 18      | ✅ Acesso Permitido       |
| Carlos | 22      | ❌ Fora do horário        |
| Pedro  | 15      | ❌ Usuário não cadastrado |

---


 🎓 Aprendizados

Este projeto reforça conceitos fundamentais da programação:

* Estruturas condicionais
* Validação de dados
* Regras de negócio
* Tomada de decisão automatizada
* Simulação de sistemas reais

---

👩‍💻 Autora

**Paolla Paula Veronez**

---

Só me falar que eu preparo a versão premium para destacar ainda mais seu GitHub 🚀
