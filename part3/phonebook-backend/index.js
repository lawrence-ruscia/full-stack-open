import express from 'express';
import morgan from 'morgan';
import { phonebook } from './phonebook.js';

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

const app = express();

app.use(express.json());

morgan.token('body', (req, res) => {
  if (req.method === 'POST' && req.body && Object.keys(req.body).length > 0) {
    return JSON.stringify(req.body);
  }

  return '-';
});
app.use(morgan(':method :url :status :response-time ms - payload: :body'));

app.get('/api/persons', (req, res) => {
  return res.json(phonebook);
});

app.get('/api/persons/:id', (req, res) => {
  const id = req.params.id;
  const personInfo = phonebook.find((entry) => entry.id === id);

  if (!personInfo) {
    return res.sendStatus(404);
  }

  return res.json(personInfo);
});

app.post('/api/persons', (req, res) => {
  const body = req.body;

  const { name, number } = body ?? {};
  if (!name || !number) {
    return res.status(400).json({ error: 'Name or number is missing.' });
  }

  const duplicateExists = phonebook.find((entry) => entry.name === body.name);

  if (duplicateExists) {
    return res
      .status(409)
      .json({ error: 'An entry with this name already exists.' });
  }

  const personInfo = {
    id: generateId(),
    name: body.name,
    number: body.number,
  };

  phonebook.push(personInfo);

  return res.sendStatus(204);
});

app.delete('/api/persons/:id', (req, res) => {
  const id = req.params.id;
  const infoIndex = phonebook.findIndex((entry) => entry.id === id);

  if (infoIndex === -1) {
    return res.sendStatus(404);
  }

  phonebook.splice(infoIndex, 1);
  return res.sendStatus(204);
});

app.get('/info', (req, res) => {
  const infoCount = phonebook.length;
  res.write(`Phonebook has info for ${infoCount} people 
${new Date().toString()}
    `);

  res.end();
});

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' });
};

app.use(unknownEndpoint);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
