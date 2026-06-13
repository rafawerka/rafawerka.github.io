const botaoTema = document.getElementById('btn-tema');

if (botaoTema) {
    botaoTema.addEventListener('click', function() {
        document.body.classList.toggle('tema-claro');
        console.log("Classe tema-claro alternada no body!");
    });
}



const formulario = document.getElementById('form-contato');

if (formulario) {
    formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const assunto = document.getElementById('assunto').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (nome === "") { alert("Por favor, preencha o campo Nome."); return; }
    if (email === "") { alert("Por favor, preencha o campo E-mail."); return; }
    if (assunto === "") { alert("Por favor, preencha o campo Assunto."); return; }
    if (mensagem === "") { alert("Por favor, preencha o campo Mensagem."); return; }
    alert("Mensagem enviada com sucesso!");
    formulario.reset();
});
}

const botaoAumentar = document.getElementById('btn-aumentar');
const botaoDiminuir = document.getElementById('btn-diminuir');

let tamanhoAtualFonte = 100;

if (botaoAumentar && botaoDiminuir) {
    botaoAumentar.addEventListener('click', function() {
        if (tamanhoAtualFonte < 150) {
            tamanhoAtualFonte += 10;
            document.documentElement.style.fontSize = tamanhoAtualFonte + "%";
            console.log("Fonte aumentada para:", tamanhoAtualFonte + "%");
            }
    });

    botaoDiminuir.addEventListener('click', function() {
        if (tamanhoAtualFonte > 70) {
            tamanhoAtualFonte -= 10;
            document.documentElement.style.fontSize = tamanhoAtualFonte + "%";
            console.log("Fonte diminuída para:", tamanhoAtualFonte + "%");
        }
    });
}