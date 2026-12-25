const botao = document.getElementById("tema");

botao.addEventListener("click", function () {
    document.body.classList.toggle("claro");

    if (document.body.classList.contains("claro")) {
        botao.textContent = "🌙";
    } else {
        botao.textContent = "☀️";
    }
});

const links = document.querySelectorAll('a[href^="#"]');

links.forEach(function (link) {
    link.addEventListener("click", function (evento) {
        evento.preventDefault();

        const destino = document.querySelector(link.getAttribute("href"));
        const inicio = window.scrollY;
        const fim = destino.getBoundingClientRect().top + window.scrollY;
        const duracao = 800;
        let comeco = null;

        function animar(tempo) {
            if (!comeco) comeco = tempo;
            const progresso = Math.min((tempo - comeco) / duracao, 1);
            const suave = progresso < 0.5
                ? 4 * progresso ** 3
                : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

            window.scrollTo(0, inicio + (fim - inicio) * suave);

            if (progresso < 1) requestAnimationFrame(animar);
        }

        requestAnimationFrame(animar);
    });
});