//Criar um objeto do pacote mySQL
//Equivale a criar um objeto usando construtor no Java
const banco = require("mysql")

//Criar um novo objeto que terá os dados da conexão com o banco de dados MySql
const bd = banco.createConnection({
    host: "10.87.100.6",  //IP do MySQL
    user: "aluno",
    password: "Senai1234",
    database: "ppdm_android"
});

//Exportar o objeto bd quando o arquivo banco.js for usado
module.exports = bd;