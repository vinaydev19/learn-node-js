const EventEmitter = require('events')

const eventEmitter = new EventEmitter()

eventEmitter.on('error', (err) => {
    console.error(`error occured: ${err.message}`);
})

eventEmitter.emit('error', new Error('Something want wrong'))