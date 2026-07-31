const mpro = document.querySelector(".mpro");
let serbtn=document.querySelector(".serbtn")
console.log(serbtn);
let serinput=document.querySelector("#serinput")
console.log(serinput);



const startApp = async () => {
  try {
    const response = await fetch("https://dummyjson.com/products");
    const result = await response.json();


    const returnHTML = result.products.map((item) => {
      const { id, description, price, title, images } = item;

      return `
        <article class="product-card">
          <div class="card-image-wrapper" id="${id}">
            <img src="${images[0]}" alt="${title}" class="product-image" />
          </div>

          <div class="card-body">
            <h2 class="product-title">${title}</h2>

            <p class="product-description">
              ${description}
            </p>

            <div class="card-footer">
              <span class="product-price">$${price}</span>

              <a href="#" class="btn-details">
                View Details
              </a>
            </div>
          </div>
        </article>
      `;
    });

    
    mpro.innerHTML = returnHTML.join("");
  } catch (error) {
    console.error("Failed to fetch products:", error);
  }

  let serchhandler=async()=>{
 let servalue=serinput.value
let response = await fetch( `https://dummyjson.com/products/search?q=${search}`)
let result= await response.json()
console.log(result);

  }

serbtn.addEventListener("click",serchhandler)

};

startApp();