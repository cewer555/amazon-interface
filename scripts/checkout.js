import {cart} from "../data/cart.js";
// import updateQuantity from "../data/cart.js";
import {loadProducts, products} from "../data/products.js";
// import { updatecartquantity } from "./amazon.js";
import {formatCurrency} from "./utils/money.js";
import{hello} from "https://unpkg.com/supersimpledev@1.0.1/hello.esm.js";
import deliveroptions from "../data/deliveryoptions.js";
import "../data/backend_practice.js";
// import { updateoption,totalQuantity } from "../data/cart.js";
new Promise((resolve)=>{
  loadProducts(()=>{
    resolve("valueresolve");
  });
}).then((value)=>{
  
  console.log(value);
  renderCheckOut();
});

function renderCheckOut()
{
  let hh;
hello();

const today=dayjs();
const newd1=(today.add(7, 'days')).format('dddd, MMMM D');
const newd2=(today.add(3, 'days')).format('dddd, MMMM D');
const newd3=(today.add(1, 'days')).format('dddd, MMMM D');
console.log(newd1);
let checkoutquan=0;
let html='';
function totalp(){
  let totalc=0
  cart.carti.forEach((cartitem)=>{
      products.forEach((product)=>{
        if(product.id===cartitem.productId){

            totalc=totalc+(product.priceCents*cartitem.Quantity);
        }
    })
  })
  return totalc;
}
cart.carti.forEach((cartitem)=>{
    let matchingproduct;
    
    
      
      products.forEach((product)=>{
        if(product.id===cartitem.productId){
            matchingproduct=product;
        
        }
    })
  
    
    
    html=html+`
    <div class="cart-item-container js-productsum-${matchingproduct.id}">
            <div class="delivery-date" data-product-id="${matchingproduct.id}">
            
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${matchingproduct.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingproduct.name}
                </div>
                <div class="product-price">
                  $ ${formatCurrency(matchingproduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label js-quantity js-quantity-${cartitem.productId}" >${cartitem.Quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update" data-product-id="${cartitem.productId}">
                    Update
                  </span>
                  <input class="quantity-input quantity-input-${cartitem.productId}">
                  <span class="save-quantity-link link-primary js-save" data-product-id="${cartitem.productId}">Save</span>
                  <span class="delete-quantity-link link-primary js-delete" data-product-id="${matchingproduct.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    value="${newd1}"
                    class="delivery-option-input"  min="0",max="1000"
                    data-product-id=${matchingproduct.id}
                    data-option-id=${deliveroptions[0].id}
                    name=delivery-option-${matchingproduct.id}>
                  <div>
                    <div class="delivery-option-date">
                      ${newd1}
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                  value="${newd2}"
                    class="delivery-option-input"
                    data-product-id=${matchingproduct.id}
                    data-option-id=${deliveroptions[1].id}
                    name=delivery-option-${matchingproduct.id}>
                  <div>
                    <div class="delivery-option-date">
                       ${newd2}
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                  value="${newd3}"
                    class="delivery-option-input"
                    data-product-id=${matchingproduct.id}
                    data-option-id=${deliveroptions[2].id}
                    name=delivery-option-${matchingproduct.id}>
                  <div>
                    <div class="delivery-option-date">
                       ${newd3}
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>`


});
function orderhtml(){
  let tt=parseFloat((formatCurrency(totalp())));
        let ti=parseFloat((formatCurrency(i())));
        let t3=parseFloat((tt+ti).toFixed(2));
        let t4=parseFloat((10*t3/100).toFixed(2));
        console.log(t4);
        let t5=parseFloat((t4+t3).toFixed(2));
        document.querySelector(".payment-summary").innerHTML=
        `
        
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${cart.totalQuantity()}):</div>
            <div class="payment-summary-money">$${tt}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${ti}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${t3}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${t4}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${t5}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
        
        `;
        
}
document.querySelector(".js-checksum").innerHTML=html;
function cartquan(){
  let total=0;
        cart.carti.forEach((p)=>{
            total+=p.Quantity;
        });
  document.querySelector(".js-checkheader").innerHTML=total;
  return total;
  

}
cartquan();
document.querySelectorAll(".js-delete").forEach((link)=>

{
link.addEventListener("click",()=>
{
    
    const productId=link.dataset.productId;
    cart.removefromcart(productId);
    document.querySelector(`.js-productsum-${productId}`).remove();
     cartquan();
     orderhtml();
    
})
});


document.querySelectorAll(".js-update").forEach(

  (updateLink)=>{
    updateLink.addEventListener("click",()=>{
      const productId=updateLink.dataset.productId;
      document.querySelector(`.js-productsum-${productId}`).classList.add("is-editing-quantity");
      
    });

  }
)

;

document.querySelectorAll(".js-save").forEach(
  (savelink)=>{
    savelink.addEventListener("click",()=>{
      
      const productId=savelink.dataset.productId;
      let newQuan=Number(document.querySelector(`.quantity-input-${productId}`).value);
      document.querySelector(`.js-quantity-${productId}`).innerHTML=newQuan;
      cart.updateQuantity(productId,newQuan);
      document.querySelector(`.js-productsum-${productId}`).classList.remove("is-editing-quantity");
      document.querySelector(".js-checkheader").innerHTML=cartquan();
      orderhtml();
      

    })

    savelink.addEventListener("KeyboardEvent",(event)=>{
      
      if (event.target==="Enter"){
        console.log("it works");
      const productId=savelink.dataset.productId;
      let newQuan=Number(document.querySelector(`.quantity-input-${productId}`).value);
      document.querySelector(`.js-quantity-${productId}`).innerHTML=newQuan;
      cart.updateQuantity(productId,newQuan);
      document.querySelector(`.js-productsum-${productId}`).classList.remove("is-editing-quantity");
      document.querySelector(".js-checkheader").innerHTML=cartquan();

      }

    })
    
  }

);


function i(){
  let tc=0;
  cart.carti.forEach((c)=>{
    console.log(c);
    deliveroptions.forEach((d)=>{
      if(c.deloptid==d.id){
        

        tc=tc+d.priceCents;
      }
    });
  });
  return Math.round(tc);
  }

// JSON.parse(localStorage.getItem('ordersumry'));
let summar;
let deliverydate=document.querySelectorAll(".delivery-date");
let radioset=document.querySelectorAll('.delivery-option-input');
radioset.forEach((radiobut)=>
{ 
  radiobut.addEventListener
  ('click',()=>{
    let optionid=radiobut.dataset.optionId;
  cart.updateoption(radiobut.dataset.productId,optionid);
    console.log(optionid);
    deliverydate.forEach(
      
      (deldate)=>{
        if(radiobut.dataset.productId===deldate.dataset.productId){
        let prodid=deldate.dataset.productId;
        let selected=document.querySelector(`input[name=delivery-option-${prodid}]:checked`);
        console.log(selected.dataset.optionId);
        deldate.innerHTML=`Delivery date:${selected.value}`;
        orderhtml();
        

        }

        
      }
    )
    
  
  localStorage.setItem('ordersumry',JSON.stringify(summar));}

)
})

cart.carti.forEach((c)=>{
  radioset.forEach((r)=>
  {
    if(c.productId===r.dataset.productId){
      if(c.deloptid===r.dataset.optionId){
        r.checked=true;
      }
    }
  })
});


// console.log(updatecartquantity())

}
