class Car{
    #brand;
    #model;
    speed;
    isTrunkOpen;
    constructor(brand,model){
        this.#brand=brand;
        this.#model=model;
        this.speed=0;
        this.isTrunkOpen=false;
        

    }
    displayInfo(){
        console.log('brand',this.#brand);
        console.log('model',this.#model);
        console.log('speed',this.speed);
        console.log('trunk open',this.isTrunkOpen);
    }
    go(){
        if(this.isTrunkOpen===false && this.speed<=200)
        this.speed=this.speed+5;
        this.displayInfo();
    }
    break(){
        if(this.speed-5>=0)
        this.speed=this.speed-5;
        

    }
    openTrunk(){
        if(this.speed===0)
            this.isTrunkOpen=true;
        this.displayInfo();
    }
    closeTrunk(){
            this.isTrunkOpen=false;
            this.displayInfo();
    }
    
}


class RaceCar extends Car{
    acceleration;
    constructor(brand,model,acceleration){
        super(brand,model);
        this.acceleration=acceleration;

    }
    go(){
        this.speed=this.speed+this.acceleration;

    }
    openTrunk(){
        this.isTrunkOpen=false;

    }
    closeTrunk(){
        this.isTrunkOpen=false;
    }

}
export const car1=new Car('Toyota','corolla');
export const car2=new Car('Tesla','model 3');

export const Rcar1=new RaceCar('McLaren','F1',20);
