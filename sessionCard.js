let title = document.getElementById('title');
let price = document.getElementById('price');
let task = document.getElementById('task');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let submit = document.getElementById('submit');
let count = document.getElementById('count');
let category = document.getElementById('category');
let x = 'create';
let temp;

// Parse data from localStorage, fallback to empty array if not found
let dataProducts = JSON.parse(localStorage.getItem('ProductCruds')) || [];

function getTotal() {
    let result = (+price.value + +task.value + +ads.value) - +discount.value;
    total.textContent = result;
}

submit.onclick = function () {
    let newProduct = {
        title: title.value,
        price: price.value,
        task: task.value,
        ads: ads.value,
        discount: discount.value,
        total: total.value,
        category: category.value,
        count: count.value
    };

    if (!title.value || !price.value || !task.value || !ads.value || !discount.value || !category.value) {
        alert('Please fill in all fields');
        return;
    }

    if (x === 'create') {
        if (newProduct.count > 1) {
            for (let i = 0; i < newProduct.count; i++) {
                dataProducts.push(newProduct);
            }
        } else {
            dataProducts.push(newProduct);
        }
    } else {
        dataProducts[temp] = newProduct;
        x = 'create';
    }

    localStorage.setItem('ProductCruds', JSON.stringify(dataProducts));
    clearText();
    readData();
};

function clearText() {
    title.value = '';
    price.value = '';
    task.value = '';
    ads.value = '';
    discount.value = '';
    count.value = '';
    category.value = '';
    total.textContent = '';
    count.style.display = 'block'; // Reset count visibility for creating new products
    submit.textContent = 'Submit'; // Reset button text for creating new products
}

function readData() {
    let table = '';
    for (let i = 0; i < dataProducts.length; i++) {
        table += `<tr>
            <td>${i + 1}</td>
            <td>${dataProducts[i].title}</td>
            <td>${dataProducts[i].price}</td>
            <td>${dataProducts[i].task}</td>
            <td>${dataProducts[i].ads}</td>
            <td>${dataProducts[i].discount}</td>
            <td>${dataProducts[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteProduct(${i})" id="delete">delete</button></td>
        </tr>`;
    }
    document.getElementById('tbody').innerHTML = table;
}
readData();

function deleteProduct(i) {
    dataProducts.splice(i, 1);
    localStorage.setItem('ProductCruds', JSON.stringify(dataProducts));
    readData();
}

function updateData(i) {
    title.value = dataProducts[i].title;
    price.value = dataProducts[i].price;
    task.value = dataProducts[i].task;
    ads.value = dataProducts[i].ads;
    discount.value = dataProducts[i].discount;
    category.value = dataProducts[i].category;
    getTotal();
    count.style.display = 'none';
    submit.textContent = 'Update';
    x = 'update';
    temp = i;
}
