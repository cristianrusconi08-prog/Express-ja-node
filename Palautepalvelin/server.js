const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;


app.use(express.json());

let feedbackData = [];
try {
  const data = fs.readFileSync('feedback_mock.json', 'utf8');
  feedbackData = JSON.parse(data);
} catch (error) {
  console.error('Error loading feedback data:', error);
}


app.get('/palaute', (req, res) => {
  res.json(feedbackData);
});

app.get('/palaute/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const feedback = feedbackData.find(f => f.id === id);
  if (feedback) {
    res.json(feedback);
  } else {
    res.status(404).json({ error: 'Feedback not found' });
  }
});

app.post('/palaute/uusi', (req, res) => {
  const newFeedback = req.body;
  if (!newFeedback.name || !newFeedback.email || !newFeedback.feedback) {
    return res.status(400).json({ error: 'Missing required fields: name, email, feedback' });
  }


  const newId = Math.max(...feedbackData.map(f => f.id)) + 1;
  newFeedback.id = newId;

  feedbackData.push(newFeedback);
  res.status(200).json(newFeedback);
});


app.put('/palaute/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = feedbackData.findIndex(f => f.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Feedback not found' });
  }

  const updatedFeedback = { ...feedbackData[index], ...req.body };
  feedbackData[index] = updatedFeedback;
  res.status(200).json(updatedFeedback);
});


app.delete('/palaute/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = feedbackData.findIndex(f => f.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Feedback not found' });
  }

  const deletedFeedback = feedbackData.splice(index, 1)[0];
  res.status(200).json(deletedFeedback);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});