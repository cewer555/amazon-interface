// const xhr=new XMLHttpRequest();
// xhr.open('GET','https://supersimplebackend.dev');
// xhr.send();
// new Promise((resolve)=>{
// let res=xhr.response
// resolve(res);
// }).then((res)=>{
//     if(res)
//     console.log("this is what you are looking for",res);
// })
fetch('https://supersimplebackend.dev/products').then((response)=>{
    
     console.log(response.json())
     console.log("h")
})

