
    // Base de dados JSON
const data = {
    produtos: [
        {
            id: 1,
            nome: "Iphone 15",
            preco: 4999.60,
            categoria: "Celulares",
            imagem: "imagens/iphone15.png",
            descricao: "Iphone, 256gb na cor Preta, tela OLED 6.1'' e câmera 48MP.",
            emEstoque: true
        },
        {
            id: 2,
            nome: "Galaxy S24",
            preco: 3879.60,
            categoria: "Celulares",
            imagem: "imagens/galaxyS24.png",
            descricao: "Smartphone Samsung com IA integrada, tela 6.2'' e bateria de longa duração.",
            emEstoque: true,
        },
        {
            id: 3,
            nome: "Notebook Dell Inspiron",
            preco: 3499.90,
            categoria: "Notebooks",
            imagem: "imagens/notebook.png",
            descricao: "Notebook com Intel i5, 8GB RAM, SSD 256GB e tela Full HD 15.6''.",
            emEstoque: true
        },
        {
            id: 4,
            nome: "MacBook Air M2",
            preco: 10995.00,
            categoria: "Notebooks",
            imagem: "imagens/macbook.png",
            descricao: "Notebook Apple ultrafino com chip M2, 8GB RAM e autonomia de 18h.",
            emEstoque: false
        },
        {
            id: 5,
            nome: "Fone Bluetooth JBL",
            preco: 299.90,
            categoria: "Acessórios",
            imagem: "imagens/fone.png",
            descricao: "Fone de ouvido over-ear com cancelamento de ruído e 30h de bateria.",
            emEstoque: true
        },
        {
            id: 6,
            nome: "Mouse Gamer Logitech",
            preco: 589.90,
            categoria: "Acessórios",
            imagem: "imagens/mouse.png",
            descricao: "Mouse gamer com DPI ajustável até 16000 e iluminação RGB.",
            emEstoque: true
        },
        {
            id: 7,
            nome: "PlayStation 5",
            preco: 3999.00,
            categoria: "Games",
            imagem: "imagens/playstation.png",
            descricao: "Console Sony com SSD ultrarrápido, resolução 4K e controle DualSense.",
            emEstoque: false
        },
        {
            id: 8,
            nome: "Xbox Series X",
            preco: 3799.00,
            categoria: "Games",
            imagem: "imagens/xbox.png",
            descricao: "Console Microsoft com 12 teraflops, 1TB SSD e suporte a 4K/120fps.",
            emEstoque: true
        }
    ]
};
    
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput = document.querySelector("#search");
const categorySelect =  document.querySelector("#category");
const btnRender = document.querySelector("#btnRender");

function formatPrice(preco){
    return "R$" + preco.toFixed(2);
}

function createProductCard(produto) {
    const card = document.createElement("div");
    card.setAttribute("data-id" , produto.id);
    card.classList.add("card");
    card.style.opacity = "1";
  card.style.padding = "16px";

  if (!produto.emEstoque) {
    card.style.background = "#f9f9f9";
  }

  const img = document.createElement("img");
  img.setAttribute("src", produto.imagem);
  img.setAttribute("alt", produto.nome);

  const title = document.createElement("p");
  title.classList.add("card-title");
  title.textContent = produto.nome;

  const price = document.createElement("p");
  price.classList.add("card-price");
  price.textContent = formatPrice(produto.preco);

  const category = document.createElement("p");
  category.classList.add("card-category");
  category.textContent = produto.categoria;

  const btnDetails = document.createElement("button");
  btnDetails.classList.add("btn-details");
  btnDetails.textContent = "Ver detalhes";
  btnDetails.addEventListener("click", () => {
   window.location.href=`detalhes.html?id=${produto.id}`;
});

  const btnHighlight = document.createElement("button");
  btnHighlight.classList.add("btn-highlight");
  btnHighlight.textContent = "⭐ Destacar";
  btnHighlight.addEventListener("click", () => {
    card.classList.toggle("highlight");
  });

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(price);
  card.appendChild(category);
  card.appendChild(btnDetails);
  card.appendChild(btnHighlight);

  return card;
}

function renderProducts(produtos) {
  if (!productList) return;
  productList.innerHTML = "";
  produtos.forEach(produto => {
    const card = createProductCard(produto);
    productList.appendChild(card);
  });

  // Uso de querySelectorAll
  const allCards = document.querySelectorAll(".card");
  allCards.forEach(card => {
    console.log("Card renderizado - data-id:", card.getAttribute("data-id"));
  });
}

function renderCategories() {
  const categorias = ["Todas", ...new Set(data.produtos.map(p => p.categoria))];
  categorySelect.innerHTML = "";
  categorias.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categorySelect.appendChild(option);
  });
}

function filterProducts() {
  const texto = searchInput.value.toLowerCase();
  const categoriaSelecionada = categorySelect.value;

  return data.produtos.filter(p => {
    const nomeOk = p.nome.toLowerCase().includes(texto);
    const categoriaOk = categoriaSelecionada === "Todas" || p.categoria === categoriaSelecionada;
    return nomeOk && categoriaOk;
  });
}

if(searchInput){
searchInput.addEventListener("input", () => {
renderProducts(filterProducts());
});
}

if(categorySelect){
categorySelect.addEventListener("change", () => {
renderProducts(filterProducts());
});
}

if(btnRender){
btnRender.addEventListener("click", () => {
renderProducts(filterProducts());
});
}

if(document.getElementById("product-list")){
    renderCategories();
    renderProducts(data.produtos);
}

const isDetalhes = document.getElementById("product-details") && !document.getElementById("product-list");
if(isDetalhes){
    carregarDetalhes();
}

function carregarDetalhes(){

const params = new URLSearchParams(window.location.search);

const id = parseInt(params.get("id"));

const produto = data.produtos.find(
p => p.id === id
);

if(!produto) return;

const detalhes = document.getElementById("product-details");

if(!detalhes) return;

const statusClass =
produto.emEstoque ?
"em-estoque" :
"sem-estoque";

const statusTexto=
produto.emEstoque ?
"✅ Em estoque" :
"❌ Fora de estoque";

detalhes.innerHTML=`

<img src="${produto.imagem}" width="250">

<h2>${produto.nome}</h2>

<p>
<strong>Preço:</strong>
${formatPrice(produto.preco)}
</p>

<p>
<strong>Categoria:</strong>
${produto.categoria}
</p>

<p class="${statusClass}">
${statusTexto}
</p>

<p>
${produto.descricao}
</p>

<a href="index.html">
← Voltar
</a>

`;

}

console.log("pathname:", window.location.pathname);
console.log("product-details existe?", document.getElementById("product-details"));
console.log("product-list existe?", document.getElementById("product-list"));
console.log("URL completa:", window.location.href);