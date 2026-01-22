const express = require('express');
const router = express.Router();

const MenuItem = require('./../models/menuItem');
router.post('/' , async(req,res)=>{

    try{
     const data = req.body
     const newMenu = new MenuItem(data);
     const response = await newMenu.save();
     console.log('data saved');
     res.status(200).json(response);

    }
    catch(err){
     console.error('Error fetching persons:', error);
     res.status(500).json({ error: 'Internal server error' });

    }
})


router.get('/', async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log('data fetched');
    res.status(200).json(data);

  } catch (err) {
    console.error('Error fetching menu items:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/taste/:tasteType', async (req, res) => {
  try {
    const tasteType = req.params.tasteType;

    if (
      tasteType === 'Sweet' ||
      tasteType === 'Spicy' ||
      tasteType === 'Sour'
    ) {
      const response = await MenuItem.find({ taste: tasteType });
      console.log('response fetched');
      res.status(200).json(response);
    } else {
      res.status(404).json({ error: 'Invalid taste type' });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
// 🟡 UPDATE menu item by ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid menu item ID' });
    }

    const updatedMenu = await MenuItem.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedMenu) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.status(200).json(updatedMenu);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update menu item' });
  }
});


//  DELETE menu item by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid menu item ID' });
    }

    const deletedItem = await MenuItem.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.status(200).json({ message: 'Menu item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
});

module.exports = router;