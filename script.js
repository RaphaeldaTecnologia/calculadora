// Pega o campo de exibição
let display = document.getElementById("display");

// Adiciona um número ao visor
function appendNumber(number) {
  display.value += number;
}

// Adiciona um operador (+, -, *, /)
function appendOperator(operator) {
  const lastChar = display.value.slice(-1);

  // Evita operadores repetidos seguidos (ex: ++ ou **)
  if ("+-*/".includes(lastChar)) {
    display.value = display.value.slice(0, -1) + operator;
  } else {
    display.value += operator;
  }
}

// Limpa o visor
function clearDisplay() {
  display.value = "";
}

// Remove o último caractere (backspace)
function backspace() {
  display.value = display.value.slice(0, -1);
}

// Realiza o cálculo
function calculate() {
  try {
    // Usa eval para calcular a expressão (simples)
    const result = eval(display.value);

    // Se o resultado for válido, mostra; senão mostra "Erro"
    if (result !== undefined) {
      display.value = result;
    } else {
      display.value = "Erro";
    }
  } catch (e) {
    // Se der erro na conta, mostra "Erro"
    display.value = "Erro";
  }
}

// Escuta o teclado e mapeia teclas para as funções da calculadora
document.addEventListener("keydown", function(event) {
  const key = event.key;

  if (!isNaN(key)) {
    // Se for número (0-9)
    appendNumber(key);
  } else if ("+-*/".includes(key)) {
    // Se for operador
    appendOperator(key);
  } else if (key === "Enter" || key === "=") {
    // Se pressionar Enter ou igual
    event.preventDefault(); // evita enviar formulário, se houver
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearDisplay();
  }
});

