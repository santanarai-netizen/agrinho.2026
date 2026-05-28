document.addEventListener("DOMContentLoaded", () => {
    
    // --- SISTEMA DE ACESSIBILIDADE ---
    const btnContraste = document.getElementById("btn-contraste");
    const btnAumentarTexto = document.getElementById("btn-aumentar");
    const btnDiminuirTexto = document.getElementById("btn-diminuir");
    const btnOuvir = document.getElementById("btn-ouvir");
    let tamanhoFonte = 100;

    // Alternar Alto Contraste
    btnContraste.addEventListener("click", () => {
        document.body.classList.toggle("alto-contraste");
        const trocou = document.body.classList.contains("alto-contraste");
        localStorage.setItem("altoContraste", trocou);
    });

    // Aumentar/Diminuir Fonte
    btnAumentarTexto.addEventListener("click", () => {
        if (tamanhoFonte < 140) {
            tamanhoFonte += 10;
            document.documentElement.style.fontSize = `${tamanhoFonte}%`;
        }
    });

    btnDiminuirTexto.addEventListener("click", () => {
        if (tamanhoFonte > 90) {
            tamanhoFonte -= 10;
            document.documentElement.style.fontSize = `${tamanhoFonte}%`;
        }
    });

    if (localStorage.getItem("altoContraste") === "true") {
        document.body.classList.add("alto-contraste");
    }

    // Recurso Extra: Ouvir o Texto (Acessibilidade para deficientes visuais)
    if (btnOuvir) {
        btnOuvir.addEventListener("click", () => {
            // Se já estiver tocando, cancela
            if (speechSynthesis.speaking) {
                speechSynthesis.cancel();
                btnOuvir.innerText = "🔊 Ouvir Página";
                return;
            }

            // Seleciona os textos principais do site para ler
            const textos = document.querySelectorAll("main h2, main p, main h3");
            let textoCompleto = "";
            textos.forEach(t => textoCompleto += t.innerText + ". ");

            const introducaoTexto = new SpeechSynthesisUtterance(textoCompleto);
            introducaoTexto.lang = "pt-BR";
            
            introducaoTexto.onend = () => {
                btnOuvir.innerText = "🔊 Ouvir Página";
            };

            btnOuvir.innerText = "🛑 Parar Leitura";
            speechSynthesis.speak(introducaoTexto);
        });
    }

    // --- INTERATIVIDADE DO QUIZ ---
    const btnQuiz = document.getElementById("btn-quiz");
    const resultadoQuiz = document.getElementById("resultado-quiz");

    if (btnQuiz) {
        btnQuiz.addEventListener("click", () => {
            const resposta = document.querySelector('input[name="sustentavel"]:checked');
            
            if (!resposta) {
                resultadoQuiz.innerHTML = "<p style='color: #c62828;'>Por favor, selecione uma opção!</p>";
                return;
            }

            if (resposta.value === "correto") {
                resultadoQuiz.innerHTML = "<p style='color: #2e7d32; font-weight: bold;'>🎉 Excelente! A agricultura de precisão e o manejo correto mantêm o agro forte e a natureza protegida.</p>";
            } else {
                resultadoQuiz.innerHTML = "<p style='color: #c62828; font-weight: bold;'>❌ Essa não é a melhor alternativa. O segredo está em produzir sem destruir. Tente de novo!</p>";
            }
        });
    }
});
