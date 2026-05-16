# DFWE01-Sem11-P-ginasDetalhesDin-micas
🛒 Mini Ecommerce
Nome:Luísa Braga Nery de Lima
Matrúcula: 925424

Aplicação web de mini e-commerce desenvolvida com HTML, CSS e JavaScript puro.
Os produtos são armazenados em uma estrutura JSON no app.js e renderizados dinamicamente nas páginas.
Funcionalidades implementadas:

Prints das Páginas
Home Page:
![Print Página](/imagens/homepage.png)

Página de Detalhes:
![Print página detalhes](/imagens/detalhess.png)

🗂️ Estrutura JSON
json{
  "produtos": [
    {
      "id": 1,
      "nome": "Iphone 15",
      "preco": 4999.60,
      "categoria": "Celulares",
      "imagem": "imagens/iphone15.png",
      "descricao": "Iphone, 256gb na cor Preta, tela OLED 6.1'' e câmera 48MP.",
      "emEstoque": true
    },
    {
      "id": 2,
      "nome": "Galaxy S24",
      "preco": 3879.60,
      "categoria": "Celulares",
      "imagem": "imagens/galaxyS24.png",
      "descricao": "Smartphone Samsung com IA integrada, tela 6.2'' e bateria de longa duração.",
      "emEstoque": true
    },
    {
      "id": 3,
      "nome": "Notebook Dell Inspiron",
      "preco": 3499.90,
      "categoria": "Notebooks",
      "imagem": "imagens/notebook.png",
      "descricao": "Notebook com Intel i5, 8GB RAM, SSD 256GB e tela Full HD 15.6''.",
      "emEstoque": true
    },
    {
      "id": 4,
      "nome": "MacBook Air M2",
      "preco": 10995.00,
      "categoria": "Notebooks",
      "imagem": "imagens/macbook.png",
      "descricao": "Notebook Apple ultrafino com chip M2, 8GB RAM e autonomia de 18h.",
      "emEstoque": false
    },
    {
      "id": 5,
      "nome": "Fone Bluetooth JBL",
      "preco": 299.90,
      "categoria": "Acessórios",
      "imagem": "imagens/fone.png",
      "descricao": "Fone de ouvido over-ear com cancelamento de ruído e 30h de bateria.",
      "emEstoque": true
    },
    {
      "id": 6,
      "nome": "Mouse Gamer Logitech",
      "preco": 589.90,
      "categoria": "Acessórios",
      "imagem": "imagens/mouse.png",
      "descricao": "Mouse gamer com DPI ajustável até 16000 e iluminação RGB.",
      "emEstoque": true
    },
    {
      "id": 7,
      "nome": "PlayStation 5",
      "preco": 3999.00,
      "categoria": "Games",
      "imagem": "imagens/playstation.png",
      "descricao": "Console Sony com SSD ultrarrápido, resolução 4K e controle DualSense.",
      "emEstoque": false
    },
    {
      "id": 8,
      "nome": "Xbox Series X",
      "preco": 3799.00,
      "categoria": "Games",
      "imagem": "imagens/xbox.png",
      "descricao": "Console Microsoft com 12 teraflops, 1TB SSD e suporte a 4K/120fps.",
      "emEstoque": true
    }
  ]
}

