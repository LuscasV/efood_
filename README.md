# 🍔 EFOOD – Aplicativo de Delivery

O **EFOOD** é um aplicativo de delivery desenvolvido em **React** com **TypeScript**, que permite ao usuário explorar restaurantes, visualizar seus pratos, adicionar itens ao carrinho e finalizar pedidos com pagamento via **boleto bancário** ou **cartão de crédito**.

---

## 🚀 Tecnologias Utilizadas

- ⚛️ **React** – Biblioteca principal para criação da interface  
- 🧠 **Redux Toolkit / RTK Query** – Gerenciamento de estado global e integração com API  
- 💅 **Styled Components** – Estilização moderna com CSS-in-JS  
- 🧭 **React Router DOM** – Roteamento e navegação entre páginas  
- 🧾 **Formik + Yup** – Manipulação e validação de formulários  
- 🧰 **TypeScript** – Tipagem estática e melhor manutenção do código  
- 💳 **React Input Mask** – Máscaras de campos de formulário  
- ⚡ **Fake API** – Simulação de backend para listagem de restaurantes e pratos  

---

## 🧩 Funcionalidades

- 🍽️ Listagem de **restaurantes disponíveis**
- 📜 Exibição dos **pratos** de cada restaurante
- 🛒 **Adição e remoção** de pratos no carrinho
- 💰 Cálculo automático do **valor total da compra**
- 🧾 Formulário de **dados pessoais e endereço de entrega**
- 💳 Escolha da **forma de pagamento** (boleto bancário ou cartão de crédito)
- ✅ Exibição de **mensagem de agradecimento** após finalizar o pedido

---

## 🧠 Estrutura do Projeto

efood/
├── src/
│ ├── components/ # Componentes reutilizáveis (Card, Button, etc)
│ ├── pages/ # Páginas principais (Home, Checkout, etc)
│ ├── services/ # Configuração da Fake API com RTK Query
│ ├── store/ # Redux Toolkit (slices e store global)
│ ├── styles/ # Estilos globais
│ ├── utils/ # Funções auxiliares
│ └── assets/ # Imagens e ícones
├── public/
└── package.json


---

## 🧪 Como Executar o Projeto

### 1️⃣ Clonar o repositório

git clone https://github.com/seuusuario/efood.git

## Instalar as dependências 

- npm install

## Executar o projeto

- npm start
