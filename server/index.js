const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })

// Local alias — prefer: node server.js
require('./server')
