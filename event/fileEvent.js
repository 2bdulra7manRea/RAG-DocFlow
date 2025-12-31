const EventEmitter = require("events");

class FileEvent extends EventEmitter {
  constructor() {
    super();
  }
}

const fileEvent = new FileEvent();

module.exports = fileEvent;
