const EventEmitter = require('events');

class SessionManager extends EventEmitter {
    constructor() {
        super();
        this.on('greet', (username) => {
            console.log(`Hello, ${username}! Welcome.`);
        });
        this.on('exit', (code) => {
            console.log(`Session closed with code ${code}. Goodbye!`);
        });
        this.once('greet', () => {
            console.log('First login of the day!');
        });
        this.on('error', (err) => {
            console.log(`Error occurred: ${err.message}`);
        });
    }
    trigger(command, ...args) {
        if (command === 'greet' || command === 'exit') {
            this.emit(command, ...args);
        } else {
            console.log(`Unknown event: ${command}`);
        }
    }
}
const session = new SessionManager();
session.emit('greet', 'Alice');
session.emit('greet', 'Bob');
session.emit('greet', 'Charlie');
console.log(`Current listener count for 'greet': ${session.listenerCount('greet')}`);
session.emit('exit', 0);
session.trigger('login');
session.emit('error', new Error('Custom session error'));
