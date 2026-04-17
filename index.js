const express = require('express');
const cors = require('cors')
const app = express();
app.use(express.json());
app.use(cors())
const sequelize = require('./utils/dbConnection');
const expenceRoute = require('./routes/expenceRoute');

app.use("/",expenceRoute);

const db = sequelize.sync()
.then(()=>{
  app.listen(3000,()=>{
   console.log("Server is running!");
  })
}).catch((err)=>{
 console.log(err)
})
module.exports = db;