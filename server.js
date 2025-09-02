const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const mongoHost = process.env.MONGO_HOST || 'mongo';
const mongoPort = process.env.MONGO_PORT || 27017;

mongoose.connect(`mongodb://${mongoHost}:${mongoPort}/taskdb`, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const taskSchema = new mongoose.Schema({ name: String });
const Task = mongoose.model('Task', taskSchema);

app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json({ count: tasks.length, tasks });
});

app.post('/tasks', async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Node.js app running on port 3000');
});
