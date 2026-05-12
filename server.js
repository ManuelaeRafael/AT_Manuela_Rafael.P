const express = require('express');
// const mysql = require('mysql2');
const sqlite3 = require('sqlite3').verbose() ;

const app = express();

app.listen(3000, ()=>{
    console.log("Server SQLite no ar");
});

// NOVA - CONEXÃO COM SQL
const connection = new sqlite3.Database('./database.db', (error)=>{
    if(error){
        console.log('Erro na conexão ao SQLite: ' + error.message);
        return
    }
    console.log('Conexão com SQLite (arquivo local) com sucesso!')
})

//PREPARAÇÃO DO AMBENTE
connection.serialize(()=>{
    connection.run('CREATE TABLE IF NOT EXISTS produtos (id INTEGER PRIMARY KEY AUTOINCREMENT, lot INTEGER, preco INTEGER)');
})

//rota

app.get('/', (req,res)=>{
    //NOVO (SQLite) - método query vira all, e o resulto vira rows
    connection.all('SELECT * FROM produtos', (err,rows)=>{
        if(err){
            console.log(err.message);
            res.send('Erro ao obter a lista de produtos')
        } else{
            res.send(rows);
        }
    })
});

app.get('/insere-poucos', (req, res)=>{
    //rota para inserção de dados na tabela
    const query = 'INSERT INTO produtos (lot, preco) VALUES (?,?)';
    
    connection.run(query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100]);
    connection.run (query, [Math.floor(Math.random() * 1000) + 1,Math.random().toFixed(2) * 100]);
    connection.run (query, [Math.floor(Math.random() * 1000) + 1,Math.random().toFixed(2) * 100]);
    connection.run (query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100]);
    connection.run(query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100], (err)=>{
        if (err) {
            res.send(' Erro ao popular dados')
        }else{
            res.send('<h1>Ambiente configurado com sucesso</h1><p>Vá para a rota principal para ver os dados</p>');
        };
    
    });
});

app.get('/popular-muitos', (req, res) => {
    const query = 'INSERT INTO produtos (lot, preco) VALUES (?,?)';
    let erro = false;
    for (let i = 0; i < 200; i++) {
        connection.run(query, [Math.floor(Math.random() * 1000) + 1, Math.random().toFixed(2) * 100], (err) => {
            if (err) {
                console.log(err.message);
                erro = true;
            }
        });
    }
    if (erro) {
        res.send(' Erro ao popular dados')
    } else {
        res.send('<h1>Ambiente configurado com sucesso</h1><p>Vá para a rota principal para ver os dados</p>');
    }
});