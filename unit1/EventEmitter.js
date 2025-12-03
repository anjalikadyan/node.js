//import a events
const eventEmitter=require('events');
//create emitter
const emitter=new eventEmitter();
// make a function 
emitter.on('greet',(add)=>{
    console.log('hello my name {add} is anjali kadyan');
});
//callback
emitter.emit('greet','adder');
emitter.removeListener('greet')