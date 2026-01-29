export class Product{
id;
image;
name;
rating;
priceCents;
constructor(productDetails){
this.id=productDetails.id;
this.image=productDetails.image;
this.name=productDetails.name;
this.rating=productDetails.rating;
this.priceCents=productDetails.priceCents;

}
extraInfoHTML(){
  return ``;
}

}
export class clothing extends Product{
sizeChartLink;
constructor(productDetails){
super(productDetails);
this.sizeChartLink=productDetails.sizeChartLink;
}
extraInfoHTML(){
  return `<a href="images/clothing-size-chart.png" target="_blank">size chart</a>`;
}


}
export class Appliance extends Product{
  instructionsLink;
  WarrantyLink;
  constructor(productDetails){
    super(productDetails);
    this.instructionsLink=productDetails.instructionsLink;
    this.WarrantyLink=productDetails.WarrantyLink;
  }
  extraInfoHTML(){
  return `<a href="" target="_blank">instructions</a>
          <a href="" target="_blank">warranty</a>
          `;

  }

}
export let products;
function loadProductsFetch(){
  fetch('https://supersimplebackend.dev/products').then((response)=>{
    console.log(response);
  });
}
loadProductsFetch();
export function loadProducts(fun){

  const xhr=new XMLHttpRequest();
  xhr.open('GET','https://supersimplebackend.dev/products');
xhr.send();
  xhr.addEventListener('load',()=>{
  products=JSON.parse(xhr.response)
  .map((productDetails)=>{
if (productDetails.type==="clothing")
{
 return new clothing(productDetails); 
}
else if(productDetails.type==='Appliance'){
  return new Appliance(productDetails);
}
else{
  return new Product(productDetails);
}

})


  ;
  fun();
}
)



}




