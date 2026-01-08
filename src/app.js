// ============================
//  DEPENDENCIAS
// ============================
const express = require('express');
const path = require('path');
const { engine } = require('express-handlebars');
const myconnection = require('express-myconnection');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

// ============================
//  CONFIG APP
// ============================
const app = express();
app.set('puerto', 3000);

// ============================
//  DIRECTORIO DE VISTAS
// ============================
app.set('views', path.join(__dirname, 'views'));

// ============================
//  HANDLEBARS
// ============================
app.engine('.hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main'
}));
app.set('view engine', '.hbs');

// ============================
//  MIDDLEWARES
// ============================
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ============================
//  CONEXIÓN A MYSQL (COMPROBADA)
// ============================
app.use(myconnection(mysql, {
    host: 'localhost',     // ⚠️ usa localhost para XAMPP
    user: 'root',          // ⚠️ usuario por defecto en XAMPP
    password: '',          // ⚠️ password vacío en XAMPP
    port: 3306,            // ⚠️ si SHOW VARIABLES dio otro, cámbialo
    database: 'crud_db'    // ⚠️ DB que ya verificaste que existe
}, 'single'));

// ============================
//  RUTAS
// ============================
// RUTAS
const taskRoutes = require('./routes/tasks');

app.get('/', (req, res) => {
    res.redirect('/tasks');
});

app.use('/', taskRoutes);

// ============================
//  INICIO DEL SERVIDOR
// ============================
app.listen(app.get('puerto'), () => {
    console.log(`Servidor corriendo en el puerto ${app.get('puerto')}`);
});