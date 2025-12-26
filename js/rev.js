const animation=document.querySelector('.anim');
const cardproducts=document.getElementById('cardproducts');
const dropdown=document.querySelectorAll('.dropdown-item');
const homesection=document.getElementById('homesection');
const home=document.querySelector('home');
const rowsdetails=document.getElementById('rowsdetails');
const loader=document.getElementById('loader');
let arrymodal=[];
const wait=()=>{
  loader.classList.add('d-none');
}
setInterval(wait,1200);

const products={
  bants:[
    {size:'',name:'Men’s light blue denim cargo jeans',title:'Features large side cargo pockets for a trendy and practical touch. Made from durable denim, perfect for everyday wear and casual outings',img:'img/Desktop/New folder (2)/5564 (2).jpg',desc2:' Features large side cargo pockets for a trendy and practical touch. Made from durable denim, perfect for everyday wear and casual outings',descarb:'بنطلون جينز رجالي بتصميم كارجو عصري باللون الأزرق الفاتح. يتميز بجيوب جانبية كبيرة عملية تضيف لمسة شبابية عصرية وتمنحك راحة أثناء الاستخدام',prize:'740EGP',feature:'Relaxed fit for freedom of movement',color:'Light blue wash',quality:'High-quality denim fabric',Material:"durable denim"},
    {size:'28 30 32 34 36 38',name:"Men's Jeans are a stylish and versatile addition to any man's wardrobe",title:'EGYWEAR is dedicated to creating high-quality denim that is both comfortable and elegant With contemporary designs these jeans are perfect for any occasion, allowing you to dress up or down effortless1',img:'img/Desktop/New folder (3)/fb.jpg',Material:'cotton',desc2:"Men's Jeans are a stylish and versatile addition to any man's wardrobe, blending luxury with practicality. Founded in Egypt in 2022, EGYWEAR is dedicated to creating high-quality denim that is both comfortable and elegant",prize:'1,100.00EGP',quality:'comfort and durability'},
    {size:'28 30 32 34 36 38',name:"Men's Jeans are a luxury jeans brand",title:'The brand manufactures jeans with modern and contemporary models. EGYWEAR jeans are made of high-quality materials to provide comfort and elegance. EGYWEAR jeans models are not only elegant, but also extremely practical and versatile',img:'img/Desktop/New folder (4)/1.jpg',prize:'950.00EGP',Material:'cotton',desc2:"Stylish Appearance: Modern designs suitable for various occasions Comfort: Made from high-quality cotton for all-day wear",quality:"comfort and elegance"},
    {size:'30   32  36  38  34',name:"Coup Men's Jeans",title:'designed for comfort and style, perfect for casual wear. These jeans feature a regular fit and a plain pattern, ensuring versatility for various occasions', prize:'700.00EGP',img:'img/Desktop/New folder (5)/ظ.jpg',desc2:"Fit: Regular fit for all-day comfort. Style: Casual, suitable for everyday wearLength: Standard length for a classic look",color:'Light Blue/White & Blue',Material:'Durable jeans fabric',quality:'comfort and style'},
    {size:'30  32  34  36  38',name:"SUOL Made to match your SOUL",title:" The Men's fashion brand that reflects the elegant man's style with exceptional qualityWe bring you the latest youth fashion trends at competitive prices combining modern design, comfort , and distinction in every piece",img:'img/Desktop/New folder (6)/gjjf.jpg',desc2:"The Men's fashion brand that reflects the elegant man's style with exceptional quality. We bring you the latest youth fashion trends at competitive prices, combining modern design,comfort, and distinction in every piece",Material:'cotton/lycra',quality:'premium',style:'wide leg',prize:'1,100.00EGP'},
    {size:'36 34 32',name:"Men's wide leg jeans",title:"Men's wide leg jeans, excellent quality, made of pure cotton, one of the finest types of jeans",img:'img/Desktop/New folder (7)/234.jpg',prize:'750.00EGP',desc2:"excellent quality, made of pure cotton, one of the finest types of jeans",Material:'pure cotton',quality:'excellent quality',}
],
hoodies:[
{name:'Eagle Vision Hoodie',title:"The distinctive back design reflects freedom, focus, and energy in every detail A look that combines strength and elegance with a modern streetwear vibe",
desc2:'A high-quality blended Milton cotton hoodie, inspired by the power and sharp vision of the eagleThe distinctive back design reflects freedom focus, and energy in every detail Its heavy fabric keeps you warm while providing a soft comfortable feel for everyday wear',
size:' Available in all sizes (S to XXL)',
img:'img/hodees/eagle1.jpg',img2:'img/hodees/eagle2.jpg',Material:" Blended Milton cotton",
color:' White with artistic black print',
quality:' blended Milton cotton hoodie',prize:''},
{name:'Bahr Hoodie The Warmth of a Story the Elegance of a Memory',
  title:' Crafted from premium blended Milton cotton, it offers perfect warmth and a soft touch for ultimate comfort in every momentWith its simple yet elegant design, it perfectly complements any winter look', 
  desc2:'The Bahr Hoodie is more than just a piece of clothing — it’s a story to be toldInspired by the tale of “Bahr”, which speaks of someone who returned to the sea whenever they missed the one they loved — where the waves carried their beautiful memories',


  size:'S – M – L – XL – 2XL – 3XL',

  img:'img/hodees/bahr.jpg',
  
  color:'',

  img2:'img/hodees/bahr2.jpg',

  quality:' Warmth and comfort of the highest quality',

  Material:' Premium blended Milton cotton',
  prize:''
},
{name:'',
  title:'',
  desc2:'',
  size:'',
  img:'img/hodees/',
  color:'',
  img2:'',
  quality:'',
  Material:'',
prize:''
}
],
tshirt:[
{name:'Manchester United “The Treble Fest 1999” T-Shirt',
  title:'This white t-shirt celebrates Manchester United’s legendary achievement in 1999, when the team won the historic treble — the Premier League, FA Cup, and UEFA Champions League — known as The Treble Fest 1999',
  desc2:'Features a vertical front graphic design showcasing iconic moments from the three decisive matches, along with the names of some of the club’s most famous playersPaul Scholes, Jaap Stam, Andy Cole, Ole Gunnar Solskjær, Dwight Yorke, Roy Keane, David Beckham & more',
  color:'White with multicolor graphic print',
  img:'img/tshirt/united.jpg',
  size:'S – M – L – XL – 2XL – 3XL',
  img2:'img/tshirt/united2.jpg',
  quality:'100% high-quality natural cotton',
  Material:'soft, comfortable, and perfect ',prize:'300EGP'},
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
jacket:[
  {

  }
],
tops:[
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
pants:[
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
hoodieswoman:[
{
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
tshirts:[
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
shorts:[
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
hoodiess:[
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
],
fulsets:[
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
  {
    name:'',
    title:'',
    dec2:'',
    color:'',
    img:'',
    img2:'',
    size:'',
    quality:'',
    prize:'',
    Material:''
  },
]
};
function display(){
  for(let i=0;i<dropdown.length;i++){
    dropdown[i].addEventListener('click',()=>{
      const category=dropdown[i].dataset.cat
      const prods=products[category];
      let box=''
      prods.forEach((prod,index) => {
        box+=`
        <div class="col-lg-4 g-5">
        <div class="card h-100 ">
  <img src="${prod.img}" class="card-img-top" alt="...">
  <div class="card-body ">
    <h5 class="card-title">${prod.name}</h5>
    <p class="card-text">${prod.title}</p>
    <a href="#" class="btn btn-primary btnshow w-50" data-index=${index}>showdetails</a>
  </div>
 
    <div class="col">
      <small class="card-text ">MainMaterial:<span class="badge bg-secondary">${prod.Material}</span></small>
    </div>
    <div class="col">
      <small class="card-text ">Quality:<span class="badge bg-secondary">${prod.quality}</span></small>
    </div>
    <div class="col">
      <small class="card-text">Gender:<span class="badge bg-secondary">Men</span></small>
    </div>
    <div class="col">
      <small class="card-text">Cost:<span class="badge bg-secondary">${prod.prize}</span></small>
    </div>
    <div class="col">
      <small class="card-text">Size:<span class="badge bg-secondary">${prod.size}</span></small>
    </div>
</div>
        </div>
        `
      });
      cardproducts.innerHTML=box;
         homesection.classList.add('d-none')
      const btnshow=document.querySelectorAll('.btnshow')
      for (let i = 0; i<btnshow.length; i++) {
        btnshow[i].addEventListener('click',()=>{
          const index=btnshow[i].dataset.index;
          arrymodal=prods[index];
            let box='';
  box+=`
  <div class="modal" tabindex="-1" id='open'>
  <div class="modal-dialog modal-fullscreen">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">${arrymodal.name}</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body ">
      <div class="row align-items-center justify-content-center">
       <div class="col-lg">
          <img class="w-50" src='${arrymodal.img}'>
           <img class="w-50" src='${arrymodal.img2}'>
       </div>
      <div class="col-lg">
               <h3>${arrymodal.title}</h3>
               <strong>des: ${arrymodal.desc2}</strong>
                <strong>Material: ${arrymodal.Material}</strong>
       </div>
      </div>
      
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
  `
  rowsdetails.innerHTML=box;
  let modal=new bootstrap.Modal(document.getElementById('open'));
  modal.show();
          })
        }
      }
    )
  }


}
display();
