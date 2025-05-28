export let cart;
let tottalItems=0;
loadfromstorage();
export function loadfromstorage(){
    cart=JSON.parse(localStorage.getItem('cart'));



if (!cart){
    cart=[{
        productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",Quantity:1,deloptid:'1'},
        // {productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",Quantity:1,deloptid:'2'}
    ];

}
}
export function storecart(){
    localStorage.setItem('cart',JSON.stringify(cart));
    
}

export function addtocart(productId,quan){
    let matchedItem;
        
        cart.forEach((cartitem)=>{
            if(cartitem.productId===productId){
                matchedItem=cartitem;
            }


        });
        if(matchedItem){
            matchedItem.Quantity+=quan;

        }
        else{
            cart.push({
                productId:productId,Quantity:quan,
                deloptid:'4'
                
            });
        }
        storecart();
        
}
export function removefromcart(id){
    let updateCart=[];
     updateCart=cart.filter((cartitem)=>{
        if(cartitem.productId!=id){
            return true;
        }
        

    });
    cart=updateCart;
    storecart();
    
}

export function updateQuantity(productid,newquantity){
    cart.forEach((product)=>{
        if(product.productId===productid){
            product.Quantity=newquantity;
            
        }
        
    })
    storecart();
}
export function updateoption(pid,option){
    cart.forEach((product)=>{
        if(product.productId===pid){
            product.deloptid=option;
            
        }
       
    })
    storecart();
}
export function totalQuantity(){
    cart.forEach((cartitem)=>{
        tottalItems=tottalItems+cartitem.Quantity;

    });
    let newquant=tottalItems;
    tottalItems=0;
    return newquant;
    

}

// function priceof(pid){
//     products.forEach((p)=>
//     {
//         if(p.id===pid){
//            return p.priceCents;
//         }
//     });
// }
cart.forEach((ca)=>{
console.log(ca);
});

export default updateQuantity;

