const User = require('../models/User');

exports.getSupportAgents = async (req, res) => {
  try {
    const agents = await User.findAll({
      where: { role: 'support_agent' },
      attributes: ['id', 'name', 'email'],
    });
    res.json(agents);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch support agents' });
  }
};
