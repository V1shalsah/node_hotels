const express = require('express');
const router = express.Router();
const Person = require('../models/person');

router.post('/', async (req, res) => {
try {
const newPersonData = req.body;
const newPerson = new Person(newPersonData);
const savedPerson = await newPerson.save();
console.log('Saved person to database');
res.status(201).json(savedPerson);
} catch (error) {
console.error('Error saving person:', error);
res.status(500).json({ error: 'Internal server error' });
}
});


router.get('/', async (req, res) => {
try {
const persons = await Person.find();
res.json(persons);
} catch (error) {
console.error('Error fetching persons:', error);
res.status(500).json({ error: 'Internal server error' });
}
});

router.get('/:workType', async (req, res) => {
  try {
    const workType = req.params.workType; // Extract workType from URL

    if (
      workType === 'chef' ||
      workType === 'manager' ||
      workType === 'waiter'
    ) {
      const response = await Person.find({ work: workType });
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'Invalid work type' });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const personId = req.params.id;          // Extract id from URL
    const updatedPersonData = req.body;      // Updated data

    const response = await Person.findByIdAndUpdate(personId,updatedPersonData,
      {
        new: true,          // return updated document
        runValidators: true // run schema validations
      }
    );

    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('data updated');
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id;

    const deletedPerson = await Person.findByIdAndDelete(personId);

    if (!deletedPerson) {
      return res.status(404).json({ error: 'Person not found' });
    }

    res.status(200).json({ message: 'Person deleted successfully' });
  } catch (error) {
    console.error('Error deleting person:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});



module.exports = router;