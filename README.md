# SkillMatch JS

## Sobre o projeto

O SkillMatch JS é um simulador de compatibilidade entre candidatos e vagas Front-End desenvolvido em JavaScript.

O sistema compara as habilidades do candidato com os requisitos das vagas e apresenta:

- percentual de compatibilidade;
- habilidades encontradas;
- habilidades faltantes;
- classificação da compatibilidade;
- melhor vaga encontrada;
- recomendação de estudos.

Este projeto foi desenvolvido como mini-projeto avaliativo da disciplina de JavaScript.


## Objetivo

Praticar os conceitos fundamentais de JavaScript estudados no módulo:

- lógica de programação;
- arrays;
- objetos;
- funções;
- métodos de array;
- Programação Orientada a Objetos;
- classes;
- herança;
- uso do this;
- operadores;
- condicionais;
- GitHub;
- Kanban.

## Funcionalidades

### Perfil do candidato
O sistema possui um objeto representando um candidato Front-End contendo:
- nome;
- cidade;
- email;
- habilidades;
- experiência;
- modalidade desejada.

### Análise de vagas
O projeto compara o perfil do candidato com vagas fictícias de Front-End.

### Compatibilidade
O sistema calcula:
- habilidades compatíveis;
- habilidades faltantes;
- percentual de compatibilidade.

### Classificação
As vagas são classificadas como:
- Alta compatibilidade;
- Média compatibilidade;
- Baixa compatibilidade.

### Melhor vaga
O sistema identifica automaticamente a vaga mais compatível com o candidato.

### Recomendação de estudos
O projeto recomenda conteúdos para estudo com base nas habilidades faltantes.


## Estrutura do projeto

```txt
skillmatch-js/
│
├── index.html
├── skillmatch.js
└── README.md
```
## Como executar o projeto

1. Abra o projeto no VS Code.
2. Instale a extensão **Live Server**.
3. Clique com o botão direito no arquivo HTML.
4. Selecione a opção **Open with Live Server**.
5. O projeto será aberto automaticamente no navegador.

## Extensões necessárias

- Live Server

## Tecnologias utilizadas

- JavaScript
- VS Code
- GitHub

## Organização do projeto

O desenvolvimento foi organizado utilizando Kanban com as seguintes colunas:

- Backlog
- A Fazer
- Em andamento
- Concluído

## Como a internet funciona

Na arquitetura cliente-servidor:
- o cliente realiza uma solicitação;
- o servidor processa os dados;
- o servidor retorna uma resposta.

Neste projeto, as vagas são simuladas localmente utilizando JavaScript.

## Melhorias futuras

- adicionar interface gráfica;
- adicionar classe para representar os resultados das analises;
- extender o projeto para lidar com multiplos candidatos;

