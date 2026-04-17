const Expence = require('../models/expence');

const addExpence = async (req, res) => {
  try {
    const { expence_name, amount } = req.body;

    const expence = await Expence.create({
      expence_name,
      amount
    });

    return res.status(201).json({
      message: 'A new Expence Created',
      data: expence
    });

  } catch (err) {
    return res.status(500).json({ Error: err.message });
  }
};

const getExpences = async (req, res) => {
  try {
    const expences = await Expence.findAll();

    if (expences.length === 0) {
      return res.status(404).json({
        message: "No expences found"
      });
    }

    return res.status(200).json(expences);

  } catch (err) {
    console.log(err.message);
    return res.status(500).json({
      Error: 'Failed to fetch expences'
    });
  }
};

const deleteExpence = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCount = await Expence.destroy({
      where: { id }
    });

    if (deletedCount === 0) {
      return res.status(404).json({
        message: "Expence not found!"
      });
    }

    return res.status(200).json({
      message: 'Expence Deleted successfully'
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      Error: 'Failed to delete expence'
    });
  }
};

const updateExpence = async(req,res) =>{
  try{

  }
  catch(err){
   console.error(err)
   res.status(500).json({Error:'Failed to delete expence!'})
  }
}
module.exports = { addExpence, getExpences, deleteExpence , updateExpence};