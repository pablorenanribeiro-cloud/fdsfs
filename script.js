// 1. Array com pelo menos 12 produtos
const produtos = [
    { id: 1, nome: "Smartphone X", preco: 2500, promocao: 2200, categoria: "celulares", avaliacao: "⭐⭐⭐⭐⭐", img: "imagens/celular1.jpg", desc: "Smartphone de última geração com ótima câmera." },
    { id: 2, nome: "Smartphone Y", preco: 1800, promocao: null, categoria: "celulares", avaliacao: "⭐⭐⭐⭐", img: "imagens/celular2.jpg", desc: "Bateria de longa duração e tela OLED." },
    { id: 3, nome: "Smartphone Z", preco: 3200, promocao: 3000, categoria: "celulares", avaliacao: "⭐⭐⭐⭐⭐", img: "imagens/celular3.jpg", desc: "O mais rápido da categoria." },
    { id: 4, nome: "Celular Básico", preco: 800, promocao: null, categoria: "celulares", avaliacao: "⭐⭐⭐", img: "imagens/celular4.jpg", desc: "Perfeito para o dia a dia." },
    { id: 5, nome: "Notebook Pro", preco: 5500, promocao: 5000, categoria: "notebooks", avaliacao: "⭐⭐⭐⭐⭐", img: "imagens/note1.jpg", desc: "Para profissionais exigentes." },
    { id: 6, nome: "Notebook Gamer", preco: 6500, promocao: null, categoria: "notebooks", avaliacao: "⭐⭐⭐⭐⭐", img: "imagens/note2.jpg", desc: "Rode todos os jogos no ultra." },
    { id: 7, nome: "Notebook Estudante", preco: 2200, promocao: 1900, categoria: "notebooks", avaliacao: "⭐⭐⭐⭐", img: "imagens/note3.jpg", desc: "Leve e prático para estudos." },
    { id: 8, nome: "Notebook Office", preco: 3000, promocao: null, categoria: "notebooks", avaliacao: "⭐⭐⭐⭐", img: "imagens/note4.jpg", desc: "Ideal para o trabalho diário." },
    { id: 9, nome: "Fone Bluetooth", preco: 300, promocao: 250, categoria: "acessorios", avaliacao: "⭐⭐⭐⭐⭐", img: "imagens/fone1.jpg", desc: "Cancelamento de ruído ativo." },
    { id: 10, nome: "Mouse Sem Fio", preco: 150, promocao: null, categoria: "acessorios", avaliacao: "⭐⭐⭐⭐", img: "imagens/mouse.jpg", desc: "Design ergonômico." },
    { id: 11, nome: "Teclado Mecânico", preco: 450, promocao: 400, categoria: "acessorios", avaliacao: "⭐⭐⭐⭐⭐", img: "imagens/teclado.jpg", desc: "Switches azuis para digitação precisa." },
    { id: 12, nome: "Carregador Rápido", preco: 120, promocao: null, categoria: "acessorios", avaliacao: "⭐⭐⭐⭐", img: "imagens/carregador.jpg", desc: "Carga de 0 a 100% em 40 minutos." }
];

let carrinho = [];
let favoritos = [];

const produtosContainer = document.getElementById('produtos-container');
const itensCarrinho = document.getElementById('itens-carrinho');
const valorTotal = document.getElementById('valor-total');
const contadorCarrinho = document.getElementById('contador-carrinho');

// 2. Renderizar Produtos
function renderizarProdutos(lista) {
    produtosContainer.innerHTML = '';
    lista.forEach(produto => {
        const precoExibicao = produto.promocao 
            ? `<p class="preco-antigo">R$ ${produto.preco.toFixed(2)}</p><p class="preco">R$ ${produto.promocao.toFixed(2)}</p>` 
            : `<p class="preco">R$ ${produto.preco.toFixed(2)}</p>`;
        
        const tagPromocao = produto.promocao ? `<span class="promocao-tag">Promoção</span>` : '';
        const isFavorito = favoritos.includes(produto.id) ? 'ativo' : '';

        const article = document.createElement('article');
        article.classList.add('produto');
        article.innerHTML = `
            ${tagPromocao}
            <button class="favorito ${isFavorito}" onclick="toggleFavorito(${produto.id})">❤️</button>
            <img src="${produto.img}" alt="${produto.nome}" onerror="this.src='https://via.placeholder.com/250x200?text=Sem+Imagem'">
            <h3>${produto.nome}</h3>
            <p>${produto.desc}</p>
            <p class="avaliacao">${produto.avaliacao}</p>
            ${precoExibicao}
            <button onclick="adicionarAoCarrinho(${produto.id})">🛒 Adicionar</button>
        `;
        produtosContainer.appendChild(article);
    });
}

// 3. Funcionalidades de Filtro e Pesquisa
document.querySelectorAll('.btn-filtro').forEach(botao => {
    botao.addEventListener('click', (e) => {
        document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('ativo'));
        e.target.classList.add('ativo');
        
        const categoria = e.target.getAttribute('data-categoria');
        if (categoria === 'todos') {
            renderizarProdutos(produtos);
        } else {
            const filtrados = produtos.filter(p => p.categoria === categoria);
            renderizarProdutos(filtrados);
        }
    });
});

document.getElementById('busca').addEventListener('input', (e) => {
    const termo = e.target.value.toLowerCase();
    const filtrados = produtos.filter(p => p.nome.toLowerCase().includes(termo));
    renderizarProdutos(filtrados);
});

// 4. Carrinho de Compras (Adicionar, Remover, Calcular)
function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    const precoReal = produto.promocao ? produto.promocao : produto.preco;
    
    carrinho.push({ ...produto, precoFinal: precoReal });
    atualizarCarrinho();
    mostrarToast();
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    itensCarrinho.innerHTML = '';
    let total = 0;
    
    carrinho.forEach((item, index) => {
        total += item.precoFinal;
        itensCarrinho.innerHTML += `
            <div class="item-carrinho">
                <span>${item.nome}</span>
                <span>R$ ${item.precoFinal.toFixed(2)}</span>
                <button class="btn-remover" onclick="removerDoCarrinho(${index})">X</button>
            </div>
        `;
    });
    
    valorTotal.innerText = total.toFixed(2);
    contadorCarrinho.innerText = carrinho.length;
}

// 5. Extras (Favoritos, Toast, Modo Escuro, Menu Responsivo)
function toggleFavorito(id) {
    if (favoritos.includes(id)) {
        favoritos = favoritos.filter(fav => fav !== id);
    } else {
        favoritos.push(id);
    }
    renderizarProdutos(produtos); // Re-renderiza para atualizar os corações
}

function mostrarToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('escondido');
    setTimeout(() => {
        toast.classList.add('escondido');
    }, 3000);
}

document.getElementById('btn-tema').addEventListener('click', () => {
    document.body.classList.toggle('tema-escuro');
});

document.getElementById('menu-toggle').addEventListener('click', () => {
    document.getElementById('menu').classList.toggle('ativo');
});

const carrinhoLateral = document.getElementById('carrinho-lateral');
document.getElementById('btn-carrinho').addEventListener('click', () => carrinhoLateral.classList.remove('escondido'));
document.getElementById('btn-fechar-carrinho').addEventListener('click', () => carrinhoLateral.classList.add('escondido'));

document.getElementById('btn-finalizar').addEventListener('click', () => {
    if(carrinho.length === 0) return alert("O carrinho está vazio!");
    alert("Compra finalizada com sucesso! Obrigado pela preferência.");
    carrinho = [];
    atualizarCarrinho();
    carrinhoLateral.classList.add('escondido');
});

document.getElementById('form-cadastro').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Cadastro realizado com sucesso!");
    e.target.reset();
});

// Inicialização
renderizarProdutos(produtos);
