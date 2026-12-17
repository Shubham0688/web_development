const EventEmitter = require('events');

const button = new EventEmitter();

function onClick(x, y) {
    console.log(`Button clicked at (${x}, ${y})`);
}

button.on('click', onClick);

button.on('mouseover', () => {
    console.log('Mouse is over the button');
});

button.emit('mouseover');
button.emit('click', 10, 20);

button.off('click', onClick);

console.log('Click listener removed');

button.emit('click', 30, 40);

console.log('Nothing happens after removal');