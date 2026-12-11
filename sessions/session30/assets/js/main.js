let searchForm = document.getElementById("searchForm")
let searchInput = document.getElementById("searchInput")
let stats = document.getElementById("stats")
let productsItems = document.getElementById("products");

console.log("loopedProducts before fetch");
let loopedProducts = "";

console.log(loopedProducts);

searchForm.addEventListener("submit", (e) => {
    console.log(e);
    e.preventDefault();
       
    console.log(searchInput.value);

    loopedProducts = "";

    fetch(`https://dummyjson.com/products/search?q=${searchInput.value}`)
      .then((res) => {
        console.log(res);
        if (res.ok) {
            return res.json();
        } else {
            throw new Error("Something went wrong!");
        }
    })
    .then((data) => {
        console.log(data.products);
        stats.innerHTML = `عرض ${data.products.length}  منتج`;
        if (data.products.length > 0) {
        data.products.forEach((item) => {
            loopedProducts += `
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="product-card h-100">
                        <div class="bg-light d-flex justify-content-center"><img class="img-fluid" src="${item.thumbnail}" /></div>
                        <div class="pt-3 d-flex justify-content-between">
                        <span class="h5 fw-light"> ${item.title}</span>
                        <span class="h5 fw-light text-color ms-2"> ${item.price}</span>
                       </div>
                    </div>
                </div>
            `;
        });
    productsItems.innerHTML = loopedProducts;
            } else {
              productsItems.innerHTML = `<div class="col-12"><div class="alert alert-warning">"لا يوجد منتجات مطابقة للبحث"</div></div>`;
            }
          })
          .catch((err) => console.log(err));
      });

      fetch("https://dummyjson.com/products")
        .then((res) => {
          console.log(res);
          if (res.ok) {
            return res.json();
          } else {
            throw new Error("Something went wrong!");
          }
        })
        .then((data) => {
          console.log(data.products);
          stats.innerHTML = `عرض ${data.products.length}  منتج`;
          if (data.products.length > 0) {
            data.products.forEach((item) => {
              loopedProducts +=  `
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="product-card h-100">
                        <div class="bg-light d-flex justify-content-center"><img class="img-fluid" src="${item.thumbnail}" /></div>
                        <div class="pt-3 d-flex justify-content-between">
                        <span class="h5 fw-light"> ${item.title}</span>
                        <span class="h5 fw-light text-color ms-2"> ${item.price}</span>
                       </div>
                    </div>
                </div>
            `;
            });

            productsItems.innerHTML = loopedProducts;
          } else {
            productsItems.innerHTML = "لا يوجد منتجات";
          }

          console.log("loopedProducts after fetch");
          console.log(loopedProducts);
        })
        .catch((err) => console.log(err));