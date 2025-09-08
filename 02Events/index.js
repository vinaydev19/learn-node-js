const EventEmitter = require('events')

const eventEmitter = new EventEmitter()

eventEmitter.on('greet', (user) => {
    console.log(`hi this event ${user}`);
})
eventEmitter.on('greet', (user) => {
    console.log(`hello this event ${user}`);
})

eventEmitter.once('pushnoif', () => {
    console.log('this only noify once');
})


// eventEmitter.emit('greet', 'vinay')
// eventEmitter.emit('pushnoif')
// eventEmitter.emit('greet', 'chai')
// eventEmitter.emit('pushnoif')


const mylistener = () => console.log('this another type of listener the event');
eventEmitter.on('test', mylistener)
eventEmitter.emit("test")
eventEmitter.emit("test")
eventEmitter.removeListener('test', mylistener)
eventEmitter.emit("test")
eventEmitter.emit("test")

console.log(eventEmitter.listeners('greet'));
console.log(eventEmitter.listenerCount('greet'));
