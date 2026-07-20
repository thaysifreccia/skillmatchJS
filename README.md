# ❤️ De Match com Vagas DEVs em Santa Catarina

## 📖 Sobre o projeto

O **De Match com Vagas DEVs em Santa Catarina** é uma aplicação web desenvolvida em JavaScript que simula a compatibilidade entre um candidato e vagas da área de desenvolvimento.

Após preencher o formulário com seus dados, habilidades e preferências, o sistema compara o perfil do candidato com vagas fictícias e apresenta o percentual de compatibilidade de cada uma, destacando a vaga que mais combina com o perfil informado.

O projeto foi desenvolvido como atividade avaliativa da disciplina de JavaScript do curso de Desenvolvedor Front-End.

---

## ✨ Funcionalidades

- Cadastro do perfil do candidato;
- Salvamento automático dos dados utilizando **Local Storage**;
- Recuperação do último perfil salvo ao recarregar a página;
- Cálculo da compatibilidade entre candidato e vagas;
- Exibição de todas as vagas compatíveis;
- Destaque para a vaga com maior compatibilidade ("Melhor Match");
- Classificação da compatibilidade entre candidato e vaga;
- Recomendação de habilidades para estudo;
- Interface construída dinamicamente com JavaScript.

---

## 🧠 Como funciona

O sistema utiliza as informações passadas pelo candidato para comparar seu perfil com os requisitos de cada vaga.

Durante essa análise são considerados:

- habilidades técnicas;
- modalidade de trabalho desejada;
- experiência profissional;
- nível da vaga.

Ao final da análise o sistema apresenta:

- percentual de compatibilidade;
- classificação da vaga;
- melhor oportunidade encontrada;
- recomendações de estudo com base nas habilidades faltantes.

---

## 🛠️ Tecnologias utilizadas

- HTML5
- CSS3 (Flexbox)
- JavaScript (ES6 Modules)
- Local Storage
- Git
- GitHub

---

## 📂 Estrutura do projeto

```text
skillmatch-js/
│
├── index.html
│
├── assets/
│   ├── styles/
│   │   └── style.css
│   │
│   ├── scripts/
│   │   ├── main.js
│   │   ├── motor.js
│   │   ├── ui.js
│   │   └── storage.js
│   │
│   └── dados/
│       └── vagas.json
│
└── README.md
```

> *(Ajuste a estrutura caso seus arquivos estejam organizados de forma diferente.)*

---

## ▶️ Como executar

1. Clone este repositório.

2. Abra o projeto no Visual Studio Code.

3. Instale a extensão **Live Server**.

4. Abra o arquivo `index.html`.

5. Clique em **Open with Live Server**.

---

## 📚 Conceitos praticados

Durante o desenvolvimento foram utilizados conceitos como:

- variáveis e constantes;
- funções;
- objetos;
- arrays;
- métodos de array (`map`, `filter`, `reduce`, `forEach`);
- Programação Orientada a Objetos;
- classes;
- herança;
- módulos ES6 (`import` e `export`);
- manipulação do DOM;
- eventos;
- template literals;
- Local Storage;
- Flexbox;
- organização em módulos.

---

## 📋 Organização do projeto

O desenvolvimento foi planejado utilizando a metodologia **Kanban**, dividindo as tarefas nas seguintes etapas:

- Backlog
- A Fazer
- Em Desenvolvimento
- Concluído

Acesse o [Quadro Kanban](https://trello.com/b/chgreRQs/projeto-skillmatchjs) do projeto!

---

## 🌐 Funcionamento da aplicação

O projeto é executado inteiramente no navegador.

Os dados do candidato são armazenados no **Local Storage**, permitindo que as informações permaneçam disponíveis mesmo após atualizar a página.

Todas as vagas são simuladas localmente utilizando objetos JavaScript, sem necessidade de banco de dados ou servidor.

---

## 🚀 Melhorias futuras

- filtros de vagas por cidade;
- busca por empresa;
- ordenação por compatibilidade;
- barra visual de compatibilidade;
- animações na interface;
- modo escuro;
- consumo de uma API de vagas reais;
- cadastro de múltiplos candidatos.

---

## 👩‍💻 Autora

**Thaysi Medeiros Freccia**

Projeto desenvolvido para fins de estudo no curso de Desenvolvedor Front-End.