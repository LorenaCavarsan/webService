//Criar os objetos de cada pacote
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const banco = require("./banco");

//Criar o backend usando o framework do express
const backend = express();
//Configurar o body-parser (utilizado para acessar dados mais facilmente e configura o JSON)
backend.use(bodyParser.urlencoded({extended: false}))
backend.use(bodyParser.json())

//Configuração do CORS (Cross- Origin Resource Sharing)
//Habilita o compartilhamento/ acesso de recursos que estão fora da origem, ou seja, em outra rede
//Adicionar a configuração do CORS
backend.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*"); //Permitir qualquer host
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", 'GET,PUT,POST,DELETE,PATCH');
  backend.use(cors());
  next();
});

//Configurar o caminho do método (o que ficará na url), por exemplo:
//http://localhost:3000/listarTodos
//O método de listarTodos usará GET com o SELECT
//Os objetos req (request) e res (response) são utilizados para referenciar o dispositivo que fez o pedido (request) bem como...
//... para indicar qual a resposta (res) que será enviada
backend.get("/listarTodos", (req, res) => {
    //Enviar um comando para o banco de dados usando o método query
    banco.query("SELECT * FROM produto;", 
        //Para verificar se o comando retornou erro ou sucesso
        function(error, results, fields){
            if(error){
                //Enviar uma resposta usando o res
                //Personalizar com um código de retorno e mensagem
                //código 500 - Erro no servidor (banco)
                res.status(500).json({erro: "Erro no acesso ao banco"})
            }
            //Testar no caso de resultado do banco
            if(results.length != 0){
                res.send(results);  //Select com ao menos 1 produto
            }
            else{
                res.status(204).json({resposta: "Sem conteúdo"})
            }
        }
    )
})

//Comando para cadastrar um produto (POST - INSERT)
backend.post("/cadastrar", (req, res) => {
    banco.query("INSERT INTO produto (nome, preco, quantidade)" +
        "VALUES (?, ?, ?);",
        //Adicionar os valores para cada simbolo de ?
        //Os valores serão enviados no body da requisição (req)
        [req.body.nome, req.body.preco, req.body.quantidade],
        function(error, results, fields){
            if(error){
                res.status(500).json({erro: "Erro ao conectar"})
            }
            if(results.affectedRows != 0){
                res.status(200).json({sucesso: "Produto cadastrado"})
            }
            else{
                res.status(204).json({falha: "Produto não cadastrado"})
            }
        }
    )
})

//Iniciar o backend na porta 3000
backend.listen(3000, () => {
    console.log("Backend iniciado com sucesso")
});