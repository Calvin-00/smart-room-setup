/**
 * Generates a random integer between 18 and 26.
 * @returns {number} A random temperature.
 */
function generateRandomTemperature() {
  const min = 18;
  const max = 26;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Export the function to be used in other modules
module.exports = { generateRandomTemperature };