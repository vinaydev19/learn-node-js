const EventEmitter = require('events')

class ChatRoom extends EventEmitter {
    constructor() {
        super()
        this.users = new Set();
    }

    join(user) {
        this.users.add(user)
        this.emit('join', user)
    }

    sendMsg(user, msg) {
        if (this.users.has(user)) {
            this.emit("msg", user, msg)
        } else {
            console.log(`${user} is not in this chat app`);
        }
    }

    leave(user) {
        if (this.users.has(user)) {
            this.users.delete(user)
            this.emit('leave', user)
        } else {
            console.log(`${user} is not in this chat app`);
        }
    }
}

module.exports = ChatRoom