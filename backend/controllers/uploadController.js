const Agent = require('../models/Agent');
const DistributedList = require('../models/DistributedList');
const csv = require('csv-parse');
const fs = require('fs');

exports.uploadAndDistribute = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const agents = await Agent.find();
  if (agents.length < 1) return res.status(400).json({ message: 'No agents found' });
  const items = [];
  fs.createReadStream(req.file.path)
    .pipe(csv({ columns: true, trim: true }))
    .on('data', (row) => {
      items.push({
        firstName: row.FirstName,
        phone: row.Phone,
        notes: row.Notes
      });
    })
    .on('end', async () => {
      // Distribute items
      const chunkSize = Math.floor(items.length / agents.length);
      let remainder = items.length % agents.length;
      let start = 0;
      for (let i = 0; i < agents.length; i++) {
        let end = start + chunkSize + (remainder > 0 ? 1 : 0);
        const agentItems = items.slice(start, end);
        await DistributedList.create({ agent: agents[i]._id, items: agentItems });
        start = end;
        if (remainder > 0) remainder--;
      }
      res.json({ message: 'List distributed successfully' });
    })
    .on('error', () => {
      res.status(500).json({ message: 'Error processing file' });
    });
};
