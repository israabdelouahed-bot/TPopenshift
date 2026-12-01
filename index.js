var express = require('express');
var app = express();

// sert les fichiers du dossier courant
app.use(express.static('./'));

// OpenShift injecte la variable PORT, on l'utilise si présente
var port = process.env.PORT || 8080;
app.listen(port, function () {
  console.log('Listening at http://localhost:' + port);
});