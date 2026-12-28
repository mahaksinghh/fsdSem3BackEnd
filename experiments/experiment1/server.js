const EventEmitter = require('events');
const events = new EventEmitter();
events.on('greet', name => console.log(`Hello, ${name}!`));
events.on('exit', () => console.log('Exit event received'));
events.emit('greet', 'Student');
events.emit('exit');
