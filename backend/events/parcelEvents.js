const EventEmitter = require('events');

class ParcelEvents extends EventEmitter {}

// Export one shared EventEmitter instance across the application
module.exports = new ParcelEvents();
