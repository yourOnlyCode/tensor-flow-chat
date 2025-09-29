
const tf = require('@tensorflow/tfjs');

// Simple demo: classify message as greeting, question, or other using a basic JS logic + TensorFlow.js tensor ops
const greetings = ['hi', 'hello', 'hey', 'greetings'];

// Dummy weights for demo (not a real ML model)
function classifyMessage(msg) {
  const text = msg.toLowerCase();
  if (greetings.some(g => text.includes(g))) return 0; // greeting
  if (text.endsWith('?')) return 1; // question
  return 2; // other
}

// Simulate a TensorFlow.js model (for demo)
async function getChatbotResponse(message) {
  // Convert message to tensor (for demo)
  const inputTensor = tf.tensor1d([message.length]);
  // Fake model: classify message type
  const classIdx = classifyMessage(message);
  let response;
  if (classIdx === 0) {
    response = 'Hello! How can I help you today?';
  } else if (classIdx === 1) {
    response = "That's a great question! Let me think...";
  } else {
    response = `You said: "${message}"`;
  }
  // Dispose tensor (good practice)
  inputTensor.dispose();
  return response;
}

module.exports = { getChatbotResponse };
