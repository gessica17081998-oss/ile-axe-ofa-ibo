document.addEventListener("DOMContentLoaded", () => {
  // Pergunta o nome da pessoa
  let nome = prompt("Olá! Qual é o seu nome?");
  if (!nome) nome = "Visitante";

  // Número de WhatsApp (com DDI + DDD)
  const numero = "5575981894864";

  // Mensagens personalizadas
  const mensagens = [
    `Olá Pai Rallo, gostaria de agendar uma consulta. Meu nome é ${nome}.`,
    `Olá Pai Rallo, gostaria de mais informações sobre trabalhos. Meu nome é ${nome}.`,
    `Olá Pai Rallo, quero tirar umas duvidas. Meu nome é ${nome}.`
  ];

  // Botões
  const botoes = [
    document.getElementById("btn1"),
    document.getElementById("btn2"),
    document.getElementById("btn3"),
    document.getElementById("btn4")
  ];

  // Ao clicar, abre o WhatsApp diretamente
  botoes.forEach((btn, i) => {
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.preventDefault(); // impede o comportamento padrão do link
        const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagens[i])}`;
        window.location.href = link; // redireciona direto pro WhatsApp
      });
    }
  });
});

