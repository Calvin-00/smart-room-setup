const prompt = require('prompt-sync')();
const promptHandlers = require('./prompt.js');

function main() {
  while (true) {
    // Menu Display
    console.log('\nSmart Room Setup Assistant');
    console.log('1. Add Room');
    console.log('2. Toggle Light');
    console.log('3. Set Temperature');
    console.log('4. Display Rooms');
    console.log('5. Turn Off All Lights');
    console.log('6. Exit');
    const choice = prompt('Enter your choice: ');

    switch (choice) {
      case '1':
        promptHandlers.handleAddRoom();
        break;
      case '2':
        promptHandlers.handleToggleLight();
        break;
      case '3':
        promptHandlers.handleSetTemperature();
        break;
      case '4':
        promptHandlers.handleDisplayRooms();
        break;
      case '5':
        promptHandlers.handleTurnOffAllLights();
        break;
      case '6':
        console.log('Exiting program.');
        return; 
      default:
        console.log('Invalid choice. Please try again.');
    }
  }
}

// Main function
main();