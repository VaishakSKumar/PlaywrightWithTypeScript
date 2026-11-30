class car {
    name:string;
    model:string;
    color:string;

    constructor(name:string,model:string,color:string) {
        this.name=name;
        this.model=model;
        this.color=color;        
    }

    start(){
        console.log(`${this.name} is Started`);        
    }

     stop(){
        console.log(`${this.name} is Stopped`);        
    }

    displayInformation(){
        console.log(`${this.name} with ${this.color} and ${this.model} is Used by the company`); 
    }
}

class Honda extends car {
    yearItsMade:number;
    constructor(name:string,model:string,color:string,yearItsMade:number) {
        super(name,model,color)
        this.yearItsMade=yearItsMade;
    }
    start(): void {
        super.start()
        console.log("With a Great speed")
    }

     yom(): void {
        console.log(`${this.yearItsMade} is Year of the Model`)
    }
}

let carName:car=new Honda("City","ZXI","Pink",1995);
carName.start();
carName.stop();
//carName.yom();
carName.displayInformation();