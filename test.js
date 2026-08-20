let title=document.getElementById('title')
let price=document.getElementById('price')
let task=document.getElementById('task')
let ads=document.getElementById('ads')
let discount=document.getElementById('discount')
let total=document.getElementById('total')
let submit=document.getElementById('submit')
let count=document.getElementById('count')
let category=document.getElementById('category')
let search=document.getElementById('search')

 





function getTotal(){
let sum=+price.value+ +task.value + +ads.value - +discount.value
total.innerHTML=sum
}
 

let Products;
if(localStorage.shop != null){
   Products= JSON.parse(localStorage.shop)
}
else{
    Products=[]
}
submit.onclick=function(){
    let objProduct={
        title:title.value,
        price:price.value,
        taxs:task.value,
        ads:ads.value,
        discount:discount.value,
        category:category.value,
         count:count.value
        
    }

    if(objProduct.count>1){
for(let x=0;x<objProduct.count;x++){
    Products.push(objProduct)
}
    }else{
Products.push(objProduct)
    }
     
    localStorage.setItem('shop',JSON.stringify(Products))
    console.log(Products)
    readData()
clearProduct()
}






function clearProduct(){
      title.value=''
       price.value=' '
       task.value=' '
        ads.value=' '
         discount.value=' '
        category.value=' '
        count.value=' '
}






















































































// let dataProducts;

// if(localStorage.ProductCruds !=0){
//     dataProducts=JSON.parse(localStorage.ProductCruds)
// }
// else{
//     dataProducts=[];
// }


// submit.onclick=function(){
//     let newProduct={
//         title:title.value,
//         price:price.value,
//         task:task.value,
//         ads:ads.value,
//         discount:discount.value,
//         total:total.value,
//         category:category.value,
//         count:count.value
//     }
    
//  if(x==='create'){
//     if(newProduct.count>1){
//         for(let i=0;i<newProduct.count;i++){
//             dataProducts.push(newProduct)
//         }
//       }else{
//         dataProducts.push(newProduct)
//       }
  
//  }
//  else{
//     dataProducts[temp]=newProduct
//     count.style.display='block'
//     x='create'
//  }
    
    
//     localStorage.setItem('ProductCruds',JSON.stringify(dataProducts))
//     // console.log(dataProducts)
//     clearText()
//     readData()
    
// }
 
 
// function clearText(){
//     title.value=''
//     price.value=''
//     task.value=''
//     ads.value=''
//     discount.value=''
//     count.value=''
//     category.value=''
//     total.textContent=''
// }
 
function readData(){
   let table=''
   for(let i=0;i<Products.length;i++){
    table+=`<tr>
    <td>${i+1}</td>
    <td>${Products[i].title}</td>
    <td>${Products[i].price}</td>
    <td>${Products[i].taxs}</td>
    <td>${Products[i].ads}</td>
    <td>${Products[i].discount}</td>
    <td>${Products[i].category}</td>
    <td><button onclick="updateProduct(${i})"  id="update">update</button></td>
    <td><button  onclick="deleteProduct(${i})" id="delete">delete</button></td>
    </tr>`
   }
   document.getElementById('tbody').innerHTML=table
}
 readData()




function deleteProduct(i){

    Products.splice(i,1)
    localStorage.ProductCruds= JSON.stringify(Products)
    readData()
}

// function updateProduct(i){
//     title.value=dataProducts[i].title
//     price.value=dataProducts[i].price
//     task.value=dataProducts[i].task
//     category.value=dataProducts[i].category
//     discount.value=dataProducts[i].discount
//     getTotal()
//     count.style.display='none'
//     submit.innerHTML='update'
//     x='update'
//     temp=i

// }
// function updateData(){
    
// }