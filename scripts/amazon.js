
let html='';
products.forEach((product)=>{
     html=html+`
            <div class="product-container">
                <div class="product-image-container">
                    <img class="product-image"
                    src=${product.image}>
                </div>

                <div class="product-name limit-text-to-2-lines">
                    ${product.name}
                </div>

                <div class="product-rating-container">
                    <img class="product-rating-stars"
                    src="images/ratings/rating-${(product.rating.stars)*10}.png">
                    <div class="product-rating-count link-primary">
                    ${product.rating.count}
                    </div>
                </div>

                <div class="product-price">
                    $${(product.priceCents/100).toFixed(2)}
                </div>

                <div class="product-quantity-container">
                    <select class="js-quantity-selector-${product.id}">
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    </select>
                </div>

                <div class="product-spacer"></div>

                <div class="added-to-cart">
                    <img src="images/icons/checkmark.png">
                    Added
                </div>

                <button class="add-to-cart-button button-primary js-add-cartbut" data-product-id="${product.id}">
                    Add to Cart
                </button>
                </div>`;
});

 document.querySelector(".products-grid").innerHTML=html;
// var q=1;
// document.querySelectorAll('select').forEach(
//     (val)=>{
//             val.addEventListener("click",()=>
//             {
//                 q=Number(val.value);
//                  console.log(q);
//                  selec.removeEventListenerAll("click",)
                 
//             });
        // val.addEventListener(
        //     "click",()=>{
                
        //         console.log(Number(val.value));
        //     }
        // )
//     }
// );

document.querySelectorAll(".js-add-cartbut").forEach(
 (button)=>{
    button.addEventListener("click",()=>{
        
        let productId=button.dataset.productId;
        let quan=document.querySelector(`.js-quantity-selector-${productId}`).value;
        let matchedItem;
        let total=0;
        cart.forEach((item)=>{
            if(item.Id===productId){
                matchedItem=item;
            }


        });
        if(matchedItem){
            matchedItem.Quantity+=Number(quan);
        }
        else{
            cart.push({
                Id:productId,Quantity:1
            });
        }
        cart.forEach((p)=>{
            total+=p.Quantity;
        });
        document.querySelector(".cart-quantity").innerHTML=total;
        console.log(cart);

});
}   
);