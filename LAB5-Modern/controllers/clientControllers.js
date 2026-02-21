const path = require('path');
const fs = require('fs');

const dataPath = path.join(__dirname, '..', 'data', 'clients.json');

function loadClients() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw);
}

exports.getHome = (req, res) => {
  res.render('pages/home', {
    title: 'NorthStar Advisory Services',
    page: 'home'
  });
};

exports.getClients = (req, res) => {
  const clients = loadClients();
  res.render('pages/clients', {
    title: 'Client List',
    page: 'clients',
    clients
  });
};

exports.getClientDetails = (req, res) => {
  const clients = loadClients();
  const client = clients.find(c => String(c.id) === String(req.params.id));

  if (!client) {
    return res.status(404).render('pages/clientDetails', {
      title: 'Client Not Found',
      page: 'clients',
      client: null
    });
  }

  res.render('pages/clientDetails', {
    title: `Client Profile - ${client.name}`,
    page: 'clients',
    client
  });
};