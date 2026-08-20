// getTotal
//create product
//save to localStorage
//clear after create

//read
//count

//delete
//update
//search

//clean data
let title = document.getElementById("title");
let price = document.getElementById("price");
let tasx = document.getElementById("tasx");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");

let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let search = document.getElementById("search");
let submit = document.getElementById("submit");
let mood = "create";
let temp;
function getTotal() {
  if (price != "") {
    let result = +price.value + +tasx.value + +ads.value - +discount.value;
    total.textContent = result;
  }
}

let dataProduct;
if (localStorage.product != null) {
  dataProduct = JSON.parse(localStorage.product);
} else {
  dataProduct = [];
}
submit.onclick = function () {
  let newProduct = {
    title: title.value,
    tasx: tasx.value,
    ads: ads.value,
    discount: discount.value,
    price: price.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value,
  };
 
  if (
    title.value != "" &&
    price.value != "" &&
    category.value != "" &&
    count.value < 100
  ) {
    if (mood === "create") {
      if (newProduct.count > 1) {
        for (let i = 0; i < newProduct.count; i++) {
          dataProduct.push(newProduct);
        }
      } else {
        dataProduct.push(newProduct);
      }
    } else {
      dataProduct[temp] = newProduct;
      submit.innerHTML = "create";
      count.style.display = "block";
      clearData();
    }
  }

  localStorage.setItem("product", JSON.stringify(dataProduct));
  console.log(dataProduct);

  readProduct();
};

function clearData() {
  title.value = "";
  price.value = "";
  tasx.value = "";
  ads.value = "";
  count.value = "";
  category.value = "";
  total.innerHTML = "";
  discount.value = "";
}

function readProduct() {
  let table = "";
  for (let i = 0; i < dataProduct.length; i++) {
    // table=dataProduct[i]
    console.log(dataProduct[i].price);

    table += `
    <tr>
    <td>${i}</td>
     <td>${dataProduct[i].title}</td>
      <td>${dataProduct[i].price}</td>
       <td>${dataProduct[i].tasx}</td>
        <td>${dataProduct[i].ads}</td>
          <td>${dataProduct[i].discount}</td>
            <td>${dataProduct[i].category}</td>
              
                <td> <button onclick="updateProduct(${i})">update</button></td>
                    <td> <button onclick="deleteProduct(${i})">delete</button></td>


    </tr>
    `;
  }

  document.getElementById("tbody").innerHTML = table;
}
readProduct();

function deleteProduct(i) {
  dataProduct.splice(i, 1);
  localStorage.product = JSON.stringify(dataProduct);
  readProduct();
}
function updateProduct(i) {
  title.value = dataProduct[i].title;
  price.value = dataProduct[i].price;
  tasx.value = dataProduct[i].tasx;
  ads.value = dataProduct[i].ads;
  discount.value = dataProduct[i].discount;
  count.style.display = "none";
  getTotal();
  category.value = dataProduct[i].category;
  submit.innerHTML = "update";
  temp = i;
  mood = "update";
}
