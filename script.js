let products = [
  {name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"},{name:"Headphones", price:2000, cat:"electronics"},
  {name:"T-Shirt", price:800, cat:"fashion"},
  {name:"Smartwatch", price:5000, cat:"electronics"}
];

function display(data)
{
    let div=document.querySelector("#list");
    div.innerHTML="";

    data.forEach((p)=>{
        div.innerHTML+=`
            <div class="col-md-4 mb-3">
                <div class="card">
                    <img src="../image.png" class="card-img-top">
                    <div class="card-body">
                        <h5>${p.name}</h5>
                        <p>${p.price}</p>
                    </div>
                </div>
            </div>  
        `;
    });
}

function filterprod(cat)
{
    if(cat==="all")
    {
        display(products);
    }
    else 
    {
        let filtered=products.filter(p=>p.cat===cat);
        display(filtered);
    }
}

display(products);