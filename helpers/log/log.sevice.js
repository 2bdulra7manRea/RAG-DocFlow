class LogApplication {
  #tag;
  constructor(tag) {
    this.#tag = tag;
  }

  info(...params) {}
}

const logApplication = new LogApplication("Service");

module.exports = logApplication;
