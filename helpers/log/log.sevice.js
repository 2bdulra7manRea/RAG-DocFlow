class LogApplication {
  #tag;
  constructor(tag) {
    this.#tag = tag;
  }

  error(...params) {
    console.error(...params);
  }

  info(...params) {
    console.log(...params);
  }
  warn(...params) {
    console.warn(...params);
  }
}

const logApplication = new LogApplication("Service");

module.exports = logApplication;
