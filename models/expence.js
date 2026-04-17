const db = require('../utils/dbConnection');
const {DataTypes} = require('sequelize');

const Expences = db.define('Expences',{
  id:{
    type:DataTypes.INTEGER,
    primaryKey:true,
    autoIncrement:true
  },
  expence_name:{
   type:DataTypes.STRING,
   allowNull:false
  },
  amount:{
   type:DataTypes.INTEGER,
   allowNull:false
  }
})
module.exports = Expences;