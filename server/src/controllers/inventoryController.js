import Inventory from '../models/Inventory.js';

// @desc    Create new inventory item
// @route   POST /api/inventory
// @access  Private (Admin)
export const createInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.create(req.body);
    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all inventory items
// @route   GET /api/inventory
// @access  Private (Admin)
export const getAllInventory = async (req, res) => {
  try {
    const { category, lowStock, page = 1, limit = 50 } = req.query;

    const query = {};
    if (category) query.category = category;

    let items = await Inventory.find(query)
      .sort({ category: 1, name: 1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    // Filter low stock items if requested
    if (lowStock === 'true') {
      items = items.filter(item => item.quantity <= item.minStock);
    }

    const total = await Inventory.countDocuments(query);

    // Count low stock items
    const allItems = await Inventory.find({});
    const lowStockCount = allItems.filter(item => item.quantity <= item.minStock).length;

    res.json({
      success: true,
      count: items.length,
      total,
      lowStockCount,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get single inventory item
// @route   GET /api/inventory/:id
// @access  Private (Admin)
export const getInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update inventory item
// @route   PUT /api/inventory/:id
// @access  Private (Admin)
export const updateInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update stock quantity
// @route   PATCH /api/inventory/:id/stock
// @access  Private (Admin)
export const updateStock = async (req, res) => {
  try {
    const { quantity, action } = req.body; // action: 'add' or 'subtract'

    const item = await Inventory.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    if (action === 'add') {
      item.quantity += quantity;
      item.lastRestocked = new Date();
    } else if (action === 'subtract') {
      if (item.quantity < quantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock',
        });
      }
      item.quantity -= quantity;
    } else {
      item.quantity = quantity;
    }

    await item.save();

    res.json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete inventory item
// @route   DELETE /api/inventory/:id
// @access  Private (Admin)
export const deleteInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found',
      });
    }

    res.json({
      success: true,
      message: 'Item deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get inventory stats
// @route   GET /api/inventory/stats
// @access  Private (Admin)
export const getInventoryStats = async (req, res) => {
  try {
    const totalItems = await Inventory.countDocuments();

    const allItems = await Inventory.find({});
    const lowStockItems = allItems.filter(item => item.quantity <= item.minStock);

    const totalValue = await Inventory.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: { $multiply: ['$quantity', '$costPrice'] } },
        },
      },
    ]);

    const byCategory = await Inventory.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalQuantity: { $sum: '$quantity' },
        },
      },
    ]);

    res.json({
      success: true,
      data: {
        totalItems,
        lowStockCount: lowStockItems.length,
        lowStockItems: lowStockItems.map(i => ({ _id: i._id, name: i.name, quantity: i.quantity, minStock: i.minStock })),
        totalInventoryValue: totalValue[0]?.total || 0,
        byCategory,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
