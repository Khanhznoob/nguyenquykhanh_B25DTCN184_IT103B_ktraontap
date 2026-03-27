// let products = [
//     {
//         id: 1,
//         productName: "Laptop Dell XPS 13",
//         price: 28500000,
//         stock: 12,
//         status: "Còn hàng"
//     },
//     {
//         id: 2,
//         productName: "Chuột Logitech MX Master",
//         price: 1850000,
//         stock: 34,
//         status: "Còn hàng"
//     },
//     {
//         id: 3,
//         productName: "Bàn phím Keychron K2",
//         price: 2200000,
//         stock: 7,
//         status: "Còn hàng"
//     },
//     {
//         id: 4,
//         productName: "Áo thun Basic Uniqlo",
//         price: 390000,
//         stock: 0,
//         status: "Hết hàng"
//     },
//     {
//         id: 5,
//         productName: "Cà phê rang xay 500g",
//         price: 185000,
//         stock: 58,
//         status: "Còn hàng"
//     }
// ]
// localStorage.setItem("products", JSON.stringify(products));

let products = JSON.parse(localStorage.getItem("products")) || [];
let editId = 0;

function renderProduct(products) {
    let productBody = document.getElementById("tbody");
    productBody.innerHTML = "";
    products.forEach(p => {
        productBody.innerHTML += `<tr>
            <td class="td-id">${p.id}</td>
            <td class="td-name">${p.productName}</td>
            <td class="td-price">${p.price}  đ</td>
            <td class="center" style="font-weight: 700">${p.stock}</td>
            <td class="td-status">${p.status}</td>
            <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="startEditProduct(${p.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="deleteProduct(${p.id})">✕ Xóa</button>
                  </div>
                </td>
        </tr>`;
    });
}

function addOrEditProduct(e) {
    e.preventDefault();

    const productNameElement = document.getElementById("iName");
    const productPriceElement = document.getElementById("iPrice");
    const productStockElement = document.getElementById("iStock");

    const productName = productNameElement.value;
    const productPrice = Number(productPriceElement.value);
    const productStock = Number(productStockElement.value);

    const isDuplicate = products.some(p => 
        p.productName.toLowerCase() === nameVal.toLowerCase() && p.id !== editId
    );

    if (isDuplicate) {
        alert("Tên sản phẩm này đã tồn tại, vui lòng chọn tên khác!");
        return;
    }

    if (productName.trim() === "") {
        alert("Vui lòng nhập tên sản phẩm.");
        return;
    }

    
    if (productPrice <= 0) {
        alert("Giá phải là số dương lớn hơn 0.");
        return;
    }

    if (productStock < 0) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
        return;
    }

    if (editId === 0) {
        const newProduct = {
            id: products.length !== 0 ? products[products.length - 1].id + 1 : 1,
            productName: productName,
            price: productPrice,
            stock: productStock,
            status: productStock > 0 ? "Còn hàng" : "Hết hàng"
        };
        products.push(newProduct);
    } else {
        let editIndex = products.findIndex(product => product.id === editId);
        products[editIndex].productName = productName;
        products[editIndex].price = productPrice;
        products[editIndex].stock = productStock;
        editId = 0;
        const formBtn = document.getElementById("formBtn");
        formBtn.innerText = "Thêm công việc";
    }


    
    productNameElement.value = "";
    productPriceElement.value = "";
    productStockElement.value = "";
    localStorage.setItem("products", JSON.stringify(products));
    renderProduct(products);
}

function deleteProduct(productId) {
    if (confirm("Bạn có chắc chắn muốn xóa?")) {
        let filtered = products.filter(p => p.id !== productId);
        products = filtered.map((p, index) => ({
            ...p,
            id: index + 1
        }));
        
    }
    renderProduct(products);
}

function startEditProduct(id) {
    const p = products.find(p => p.id === id);
    document.getElementById("iName").value = p.productName;
    document.getElementById("iPrice").value = p.price;
    document.getElementById("iStock").value = p.stock;
    editId = id;
    document.getElementById("btnSubmit").innerText = "Cập nhật sản phẩm";
    document.getElementById("formTitle").innerText = "Đang chỉnh sửa: " + p.productName;
}

function findProductByName() {
    const findProduct = document.getElementById("searchInput").value;
    const findProducts = products.filter(product => product.productName.includes(findProduct));
    renderProduct(findProducts);
}

renderProduct(products);