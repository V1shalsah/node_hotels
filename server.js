const express = require('express');
const app = express();
const db = require('./db');


const bodyParser = require('body-parser');
app.use(bodyParser.json());


const person = require('./models/person');
const MenuItem = require('./models/menuItem');







// import kara h router files ko
const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');
// use the router
app.use('/person', personRoutes);
app.use('/menu', menuItemRoutes);

app.get('/' , function(req,res){
    res.send('Welcome to our hotel');
})


app.listen(3000)