const prompt = require('prompt-sync')();
// Functions from rooms.js
const roomManager = require('./rooms.js');

function handleAddRoom() {
  const roomName = prompt('Enter room name: ');
  if (roomName) {
    roomManager.addRoom(roomName);
    console.log(`${roomName} has been added.`);
  } else {
    console.log('Invalid room name.');
  }
}

function handleToggleLight() {
  const roomName = prompt('Enter room name to toggle light: ');
  const room = roomManager.toggleLight(roomName);
  if (room) {
    const status = room.lightIsOn ? 'On' : 'Off';
    console.log(`${room.name} light is now ${status}`);
  } else {
    console.log('Room not found.');
  }
}

function handleSetTemperature() {
    const roomName = prompt('Enter room name to set temperature: ');
    const newTemp = prompt('Enter new temperature: ');
    const room = roomManager.setTemperature(roomName, newTemp);
    if(room) {
        console.log(`${room.name} temperature is now ${room.temperature}°C`);
    } else {
        console.log('Room not found.');
    }
}

function handleDisplayRooms() {
  const allRooms = roomManager.getAllRooms();
  if (allRooms.length === 0) {
    console.log('No rooms have been added yet.');
    return;
  }
  console.log('\n--- Room Status ---');
  allRooms.forEach(room => {
    const status = room.lightIsOn ? 'On' : 'Off';
    console.log(`Room: ${room.name}, Light: ${status}, Temperature: ${room.temperature}°C`);
  });
  console.log('-------------------\n');
}

function handleTurnOffAllLights() {
    roomManager.turnOffAllLights();
    console.log('All lights have been turned off.');
}


module.exports = {
  handleAddRoom,
  handleToggleLight,
  handleSetTemperature,
  handleDisplayRooms,
  handleTurnOffAllLights,
};