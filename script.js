const form = document.getElementById("form");
const input = document.getElementById("doc");
const resultado = document.getElementById("resultado");

function mostrar(msg, ok) {
  resultado.textContent = msg;
  resultado.className = "resultado " + (ok ? "ok" : "erro");
}

// ---- Validação de CPF (algoritmo oficial) ----
function validarCPF(cpf) {
  if (cpf.length !== 11) return false;
  // Rejeita sequências repetidas (ex: 00000000000)
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  const nums = cpf.split("").map(Number);

  // Primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += nums[i] * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== nums[9]) return false;

  // Segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) soma += nums[i] * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== nums[10]) return false;

  return true;
}

// ---- Validação de CNPJ (algoritmo oficial) ----
function validarCNPJ(cnpj) {
  if (cnpj.length !== 14) return false;
  // Rejeita sequências repetidas (ex: 00000000000000)
  if (/^(\d)\1{13}$/.test(cnpj)) return false;

  const nums = cnpj.split("").map(Number);

  const calcDigito = (qtd) => {
    let pos = qtd - 7;
    let soma = 0;
    for (let i = 0; i < qtd; i++) {
      soma += nums[i] * pos;
      pos--;
      if (pos < 2) pos = 9;
    }
    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
  };

  // Primeiro dígito (sobre os 12 primeiros)
  if (calcDigito(12) !== nums[12]) return false;
  // Segundo dígito (sobre os 13 primeiros)
  if (calcDigito(13) !== nums[13]) return false;

  return true;
}

function validar() {
  const bruto = input.value;
  const doc = bruto.replace(/\D/g, ""); // remove não-dígitos

  if (doc.length === 0) {
    mostrar("⚠️ Digite um CPF ou CNPJ.", false);
    return;
  }

  if (doc.length === 11) {
    mostrar(validarCPF(doc) ? "✅ CPF válido" : "❌ CPF inválido", validarCPF(doc));
  } else if (doc.length === 14) {
    mostrar(validarCNPJ(doc) ? "✅ CNPJ válido" : "❌ CNPJ inválido", validarCNPJ(doc));
  } else {
    mostrar(
      `❌ Documento inválido (${doc.length} dígitos). Use 11 para CPF ou 14 para CNPJ.`,
      false
    );
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validar();
});
