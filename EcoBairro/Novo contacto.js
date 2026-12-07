
const formulario = document.getElementById("formDenuncia");
const campoImagem = document.getElementById("imagemDenuncia");
const preVisualizacao = document.getElementById("preVisualizacao");
const mensagem = document.getElementById("mensagemDenuncia");

let fotografiaSelecionada = "";

campoImagem.addEventListener("change", function() {
    const ficheiro = this.files[0];

    fotografiaSelecionada = "";
    preVisualizacao.innerHTML =
        "<p>A fotografia selecionada aparecerá aqui.</p>";

    if (!ficheiro) return;

    if (!ficheiro.type.startsWith("image/")) {
        alert("Seleciona um ficheiro de imagem válido.");
        this.value = "";
        return;
    }

    if (ficheiro.size > 2 * 1024 * 1024) {
        alert("A fotografia deve ter no máximo 2 MB.");
        this.value = "";
        return;
    }

    const leitor = new FileReader();

    leitor.onload = function(evento) {
        fotografiaSelecionada = evento.target.result;

        const imagem = document.createElement("img");
        imagem.src = fotografiaSelecionada;
        imagem.alt = "Pré-visualização da denúncia";

        preVisualizacao.replaceChildren(imagem);
    };

    leitor.readAsDataURL(ficheiro);
});

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const denuncia = {
        id: Date.now(),
        nome: document.getElementById("nomeDenunciante").value.trim(),
        email: document.getElementById("emailDenunciante").value.trim(),
        localizacao: document.getElementById("localDenuncia").value.trim(),
        tipo: document.getElementById("tipoDenuncia").value,
        descricao: document.getElementById("descricaoDenuncia").value.trim(),
        imagem: fotografiaSelecionada,
        estado: "Pendente",
        data: new Date().toLocaleString("pt-PT")
    };

    const chave = "ecobairro_denuncias";

    let denuncias = [];

    try {
        denuncias = JSON.parse(localStorage.getItem(chave)) || [];

        if (!Array.isArray(denuncias)) {
            denuncias = [];
        }
    } catch {
        denuncias = [];
    }

    denuncias.push(denuncia);

    try {
        localStorage.setItem(chave, JSON.stringify(denuncias));
    } catch {
        mensagem.textContent =
            "Não foi possível guardar a denúncia. Experimenta uma fotografia menor.";
        mensagem.style.color = "#b43e36";
        return;
    }

    mensagem.textContent =
        "Denúncia enviada com sucesso! Obrigado por contribuíres para o EcoBairro.";

    mensagem.style.color = "#247347";

    formulario.reset();

    fotografiaSelecionada = "";
    preVisualizacao.innerHTML =
        "<p>A fotografia selecionada aparecerá aqui.</p>";
});
