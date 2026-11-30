function greetings(name:string):string {
    return `${name} ma`;
}

function welcomeGreet(message:string, callbackFunction:(userName:string)=>string):void {
   
   console.log(message,callbackFunction("Puppy"));
    
}

welcomeGreet("Welcome Home",greetings);