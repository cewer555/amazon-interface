class Cart{
carti=undefined;
localStoragekey;
constructor(localStoragekey)
{
    this.localStoragekey=localStoragekey;
    this.loadfromstorage();
    

}

loadfromstorage(){
    this.carti=JSON.parse(localStorage.getItem(this.localStoragekey));
    



if (!this.carti){
    this.carti=[{
        productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",Quantity:1,deloptid:'1'},
        {productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",Quantity:1,deloptid:'2'}
    ];

}
}
storecart(){
    localStorage.setItem(this.localStoragekey,JSON.stringify(this.carti));
    
}

addtocart(productId,quan){
    let matchedItem;
        
        this.carti.forEach((cartitem)=>{
            if(cartitem.productId===productId){
                matchedItem=cartitem;
            }


        });
        if(matchedItem){
            matchedItem.Quantity+=quan;

        }
        else{
            this.carti.push({
                productId:productId,Quantity:quan,
                deloptid:'4'
                
            });
        }
        this.storecart();
        
}
removefromcart(id){
    let updateCart=[];
     updateCart=this.carti.filter((cartitem)=>{
        if(cartitem.productId!=id){
            return true;
        }
        

    });
    this.carti=updateCart;
   this.storecart();
    
}

updateQuantity(productid,newquantity){
    this.carti.forEach((product)=>{
        if(product.productId===productid){
            product.Quantity=newquantity;
            
        }
        
    })
    this.storecart();
}
updateoption(pid,option){
    this.carti.forEach((product)=>{
        if(product.productId===pid){
            product.deloptid=option;
            
        }
       
    })
    this.storecart();
}
totalQuantity(){
    let tottalItems=0;
    this.carti.forEach((cartitem)=>{
        tottalItems=tottalItems+cartitem.Quantity;

    });
    let newquant=tottalItems;
    tottalItems=0;
    return newquant;
    

}


}
export const cart=new Cart('cart');
console.log(cart.carti);



const obj={
    b:2,
    bb(){
        console.log(this);
    }
}
