const http = require('http');
const dotenv = require('dotenv');
const app = require('./app');

// Load environment variables
dotenv.config();

const port = process.env.PORT || 3000;

// Create server
const server = http.createServer(app);

// Start server
server.listen(port, () => {
    console.log(`✅ Server is running on port ${port}`);
});
