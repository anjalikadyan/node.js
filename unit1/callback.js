function add(name,callback){
    console.log('hello '+name);
    callback;
}
function say(){
    console.log('hellooooo');
}
add('anjali',say());