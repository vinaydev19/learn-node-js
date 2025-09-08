const ChatRoom = require("./chatRoom.js");

const chatRoom = new ChatRoom()

chatRoom.on('join', (user) => {
    console.log(`${user} has been joined this chat`);
})

chatRoom.on('msg', (user, msg) => {
    console.log(`${user} : ${msg}`);
})

chatRoom.on('leave', (user) => {
    console.log(`${user} has been left this chat`);
})


chatRoom.join('vinay')
chatRoom.join('sneh')

chatRoom.sendMsg('vinay', 'hey sneh, hello to everyone')
chatRoom.sendMsg('sneh', 'hey vinay, hello to everyone')

chatRoom.leave('vinay')
chatRoom.sendMsg('vinay', 'this message wont be sent')
chatRoom.leave('sneh')
chatRoom.sendMsg('sneh', 'this message wont be sent')
