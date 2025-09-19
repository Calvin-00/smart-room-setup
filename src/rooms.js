// The utility function
const { generateRandomTemperature } = require('./utilities.js');

// This array will store all the room objects
let rooms = [];

// Adds a new room with default values
function addRoom(roomName) {
  const newRoom = {
    name: roomName,
    lightIsOn: false, 
    temperature: generateRandomTemperature(),
  };
  rooms.push(newRoom);
}

// Finds a room and toggles its light status
function toggleLight(roomName) {
  const room = rooms.find(r => r.name === roomName);
  if (room) {
    room.lightIsOn = !room.lightIsOn; 
    return room; 
  }
  return null; 
}

// Finds a room and sets a new temperature
function setTemperature(roomName, temp) {
    const room = rooms.find(r => r.name === roomName);
    if (room) {
        room.temperature = temp;
        return room;
    }
    return null;
}

// Turns off lights in all rooms
function turnOffAllLights() {
  rooms.forEach(room => {
    room.lightIsOn = false;
  });
}

// Returns the entire list of rooms
function getAllRooms() {
  return rooms;
}


// Export all the functions
module.exports = {
  addRoom,
  toggleLight,
  setTemperature,
  turnOffAllLights,
  getAllRooms,
};