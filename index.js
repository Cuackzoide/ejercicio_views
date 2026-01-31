const express = require("express");
const path = require("path");
const hbs = require("hbs");
const app = express();
const port = 3000;


const productos = [
    {
        nombre: "Laptop",
        precio: 1000000,
        stock: 5,
    },
    {
        nombre: "Mouse",
        precio: 20000,
        stock: 10,
    },
    {
        nombre: "Teclado",
        precio: 50000,
        stock: 10,
    }
]

app.use(express.static('public'));
app.set('view engine', 'hbs');
const viewsPath = path.join(__dirname, 'src', 'views');
app.set('views', viewsPath);
const partialsPath = path.join(viewsPath, "templates/partials");
hbs.registerPartials(partialsPath);

app.get('/', (req, res) => {
    res.render('home', { productos });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});