import {cart} from "../data/cart.js";
import { products } from "../data/products.js";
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

                <div class="added-to-cart js-addedtocart-${product.id}">
                    <img src="images/icons/checkmark.png">
                    Added
                </div>

                <button class="add-to-cart-button button-primary js-add-cartbut" data-product-id="${product.id}">
                    Add to Cart
                </button>
                </div>`;
});

 document.querySelector(".products-grid").innerHTML=html;
let addid;

document.querySelectorAll(".js-add-cartbut").forEach(
 (button)=>{
    button.addEventListener("click",()=>{
        
        clearTimeout(addid);
        
        let productId=button.dataset.productId;
        const quan=Number(document.querySelector(`.js-quantity-selector-${productId}`).value);
        document.querySelector(`.js-addedtocart-${productId}`).classList.add("temp-added");
        addpictime();

        function addpictime(){
        addid= setTimeout(
            ()=>{
            document.querySelector(`.js-addedtocart-${productId}`).classList.remove("temp-added");
        },2000);
        
    };
        let matchedItem;
        let total=0;
        cart.forEach((item)=>{
            if(item.Id===productId){
                matchedItem=item;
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
        cart.forEach((p)=>{
            total+=p.Quantity;
        });
        document.querySelector(".cart-quantity").innerHTML=total;
        console.log(cart);

});
}   
);