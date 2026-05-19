// Criação do candidato

const perfilCandidato = [{
    nome: "Thaysi Freccia",
    idade: 33,
    cidade: "Florianópolis",
    email: "frecciathayse@gmail.com",
    area: "Front-End Jr",
    habilidades: ["Html", "CSS", "JavaScript", "Git", "GitHub", "Comunicação", "Trabalho em equipe", "Inglês"],
    habilidadesJs: ["Funções", "arrays", "objetos", "classes", "operadores", "condicionais", "loops"],
    experienciaMeses: 3,
    modalidadeDesejada: "Remoto"

},
{
    nome: "Ana Carolina",
    idade: 29,
    cidade: "Florianópolis",
    email: "anacarolina@gmail.com",
    area: "Front-End Jr",
    habilidades: ["Html", "JavaScript", "Comunicação", "Trabalho em equipe"],
    habilidadesJs: ["Funções", "objetos", "operadores", "condicionais", "loops"],
    experienciaMeses: 4,
    modalidadeDesejada: "remoto",

}
]


console.log('Candidatos:', perfilCandidato)


// Criação das Vagas

const vagas = [{
    id: 1,
    empresa: "SCTECH",
    cargo: "Estagio Front-End",
    requisitos: ["JavaScript", "GitHub", "Kanban"],
    requisitosJs: ["Funções", "arrays", "objetos"],
    salario: 2000,
    modalidade: "Remoto",
    experienciaMeses: 0,
},
{
    id: 2,
    empresa: "CodeLab",
    cargo: "Desenvolvedor Front-End Jr",
    requisitos: ["JavaScript", "HTML", "Git"],
    requisitosJs: ["classes", "operadores", "loops"],
    salario: 3500,
    modalidade: "Híbrido",
    experienciaMeses: 12,
},
{
    id: 3,
    empresa: "WebSolutions",
    cargo: "Programador JavaScript Jr",
    requisitos: ["JavaScript", "CSS", "Inglês"],
    requisitosJs: ["condicionais", "classes", "herança"],
    salario: 5000,
    modalidade: "Presencial",
    experienciaMeses: 6,
}
]

console.log('Vagas:', vagas)