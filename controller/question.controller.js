const { retrieveAndAnswer } = require("../services/inference.service");

async function answerQuestion(req, res) {
  try {
    const body = req.body;
    const { question, userId } = body;
    const answer = await retrieveAndAnswer(question, userId);

    res.json({ question, answer: answer });
  } catch (error) {
    res.status(400).json({ error: "unable to process the question" });
  }
}

module.exports = { answerQuestion };
