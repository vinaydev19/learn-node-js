const EventEmitter = require('events')

class Chat extends EventEmitter {
    sendMessage(msg) {
        console.log(`msg: ${msg}`);
        this.emit('msg', msg)
    }
}

const chat = new Chat()
chat.on('msg', (msg) => {
    console.log(`new msg: ${msg}`);
})

chat.sendMessage('hello vinay')