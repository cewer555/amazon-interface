export let cart=[{
    productId:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6",Quantity:2},
    {productId:"15b6fc6f-327a-4ec4-896f-486349e85a3d",Quantity:1}
];
export function addtocart(productId,quan){
    let matchedItem;
        
        cart.forEach((cartitem)=>{
            if(cartitem.Id===productId){
                matchedItem=cartitem;
            }


        });
        if(matchedItem){
            matchedItem.Quantity+=quan;
        }
        else{
            cart.push({
                Id:productId,Quantity:quan
            });
        }
}
export function removefromcart(id){
    let updateCart=[];
     updateCart=cart.filter((cartitem)=>{
        if(cartitem.productId!=id){
            return cartitem;
        }
        

    });
    cart=updateCart;
    console.log(cart);
}