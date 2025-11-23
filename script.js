let cardContainer = document.getElementsByClassName("card-container")[0];
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    // renderizarCards(dados); // Removido para não exibir os cards ao carregar a página

    const campoBusca = document.getElementById("busca");
    const botaoBusca = document.getElementById("botao-busca"); // Assumindo que o botão tem este ID

    // Função que realiza a busca
    const executarBusca = () => {
        const termoBusca = campoBusca.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => {
            const nome = dado.nome.toLowerCase();
            const descricao = dado.descricao.toLowerCase();
            return nome.includes(termoBusca) || descricao.includes(termoBusca);
        });
        renderizarCards(dadosFiltrados);
    };

    // Aciona a busca ao clicar no botão
    botaoBusca.addEventListener("click", executarBusca);

    // Opcional: Aciona a busca ao pressionar "Enter" no campo de texto
    campoBusca.addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
            executarBusca();
        }
    });
}

function renderizarCards(dados) {
    // Limpa os cards existentes antes de renderizar os novos
    cardContainer.innerHTML = "";

    if (dados.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
         <h2>${dado.nome}</h2>
               <p>${dado.ano_surgimento}</p>
               <p>${dado.descricao}</p>
               <a href="${dado.link}" target="_self">Saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
}

// Garante que o script só vai rodar depois que o HTML for completamente carregado
document.addEventListener("DOMContentLoaded", iniciarBusca);
