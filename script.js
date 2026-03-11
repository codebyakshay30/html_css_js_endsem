// Global Variables
let comparisonList = JSON.parse(localStorage.getItem('comparisonList')) || [];
let sortAscending = true;

// Product Data with Local Images
const productData = {
'John Deere 5075E':{
type:'Tractor',
engine:'75 HP',
warranty:'3 Years',
features:'4WD, Advanced Hydraulics, Power Steering',
image:'jhon.webp'
},

'Preet 987 Self-Propelled':{
type:'Harvester',
engine:'95 HP',
warranty:'2 Years',
features:'Self-Propelled, Automatic Thresher, Large Grain Tank',
image:'PREET-987-self.jpg'
},

'Mahindra Rotavator':{
type:'Implement',
engine:'5.5 ft Width',
warranty:'1 Year',
features:'Heavy Duty, Multiple Blades, Adjustable Depth',
image:'rotavator.jpg'
},

'Mahindra 475 DI':{
type:'Tractor',
engine:'42 HP',
warranty:'2 Years',
features:'Compact Design, Fuel Efficient, Easy Maintenance',
image:'Mahindra.webp'
},

'Swaraj 855 FE':{
type:'Tractor',
engine:'55 HP',
warranty:'3 Years',
features:'Power Steering, High Torque, Low Maintenance',
image:'swaraj.webp'
},

'Heavy Duty Cultivator':{
type:'Implement',
engine:'9 Tines',
warranty:'2 Years',
features:'Rigid Frame, Depth Control, Spring Loaded',
image:'crop-cultivator.webp'
},

'Multi-Crop Seed Drill':{
type:'Implement',
engine:'11 Rows',
warranty:'1 Year',
features:'Multi-Crop Compatible, Adjustable Spacing, Metering System',
image:'seed.jpeg'
},

'Sonalika DI 60 RX':{
type:'Tractor',
engine:'60 HP',
warranty:'3 Years',
features:'Dual Clutch, High Lifting Capacity, Oil Immersed Brakes',
image:'sonalika.webp'
},

'Drip Irrigation System':{
type:'Irrigation',
engine:'1 Acre Coverage',
warranty:'2 Years',
features:'Water Saving, Drip Lines, Pressure Control',
image:'drip.jpg'
}

};


// PAGE LOAD
document.addEventListener('DOMContentLoaded',function(){

const toggle=document.getElementById('mobileToggle');
const menu=document.getElementById('navMenu');

if(toggle)
toggle.addEventListener('click',()=>menu.classList.toggle('active'));

if(window.location.pathname.includes('compare.html'))
loadComparison();

setupFilters();
setupContactForm();

});


// FILTER SETUP
function setupFilters(){

const filters=['typeFilter','engineFilter','warrantyFilter'];

filters.forEach(id=>{
const el=document.getElementById(id);
if(el) el.addEventListener('change',filterProducts);
});

const sort=document.getElementById('sortPrice');
if(sort) sort.addEventListener('click',sortByPrice);

}


// PRODUCT FILTER
function filterProducts(){

const type=document.getElementById('typeFilter').value;
const engine=document.getElementById('engineFilter').value;
const warranty=document.getElementById('warrantyFilter').value;

document.querySelectorAll('.product-card').forEach(card=>{

const show=
(type==='all'||card.dataset.type===type)&&
(engine==='all'||card.dataset.engine===engine)&&
(warranty==='all'||card.dataset.warranty===warranty);

card.style.display=show?'block':'none';

});

}


// ⭐ FIXED SORT FUNCTION
function sortByPrice(){

const grid = document.getElementById("productsGrid");
const btn = document.getElementById("sortPrice");

// get all product cards
let products = Array.from(grid.querySelectorAll(".product-card"));

// sort products based on current direction
products.sort((a,b)=>{
let priceA = parseInt(a.dataset.price);
let priceB = parseInt(b.dataset.price);
return sortAscending ? priceA - priceB : priceB - priceA;
});

// clear grid
grid.innerHTML = "";

// re-add sorted products
products.forEach(product=>{
grid.appendChild(product);
});

// toggle direction for next click
sortAscending = !sortAscending;

// update button text to show what it will do NEXT
btn.textContent = sortAscending
? "Sort: High to Low"
: "Sort: Low to High";

}


// ADD TO COMPARE
function addToCompare(btn,name,price){

if(comparisonList.length>=3){
alert('You can compare maximum 3 products');
return;
}

if(comparisonList.find(i=>i.name===name)){
alert('Product already added to comparison');
return;
}

comparisonList.push({name,price});

localStorage.setItem('comparisonList',JSON.stringify(comparisonList));

btn.textContent='Added ✓';
btn.style.background='#6b8e23';

setTimeout(()=>{
btn.textContent='Add to Compare';
btn.style.background='';
},2000);

}


// LOAD COMPARISON PAGE
function loadComparison(){

const count=document.getElementById('selectedCount');
const empty=document.getElementById('emptyState');
const table=document.getElementById('comparisonTable');

if(count) count.textContent=comparisonList.length;

if(comparisonList.length===0){

if(empty) empty.style.display='block';
if(table) table.style.display='none';

}else{

if(empty) empty.style.display='none';
if(table) table.style.display='block';

displayComparison();

}

}


// DISPLAY COMPARISON
function displayComparison(){

comparisonList.forEach((item,i)=>{

const n=i+1;
const data=productData[item.name];
if(!data) return;

const updateCell=(id,content)=>{
const el=document.getElementById(id);
if(el) el.innerHTML=content;
};

updateCell(`product${n}Header`,item.name);

updateCell(`image${n}`,
`<img src="${data.image}" style="width:100%;max-width:200px;border-radius:8px">`
);

updateCell(`price${n}`,
`<strong>₹${item.price.toLocaleString('en-IN')}</strong>`
);

updateCell(`type${n}`,data.type);
updateCell(`engine${n}`,data.engine);
updateCell(`warranty${n}`,data.warranty);
updateCell(`features${n}`,data.features);

updateCell(`emi${n}`,
`₹${Math.round(item.price*0.08958).toLocaleString('en-IN')}`
);

updateCell(`remove${n}`,
`<button onclick="removeFromCompare(${i})">Remove</button>`
);

});

}


// REMOVE FROM COMPARE
function removeFromCompare(i){

comparisonList.splice(i,1);

localStorage.setItem('comparisonList',
JSON.stringify(comparisonList));

loadComparison();

}


// CLEAR COMPARISON
function clearComparison(){

comparisonList = [];
localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
loadComparison();

}


// PRICE TOGGLE FUNCTIONS
function showBasePrice(){

if(comparisonList.length === 0) return;

let html = '<h4>Base Prices</h4><div style="display:grid;gap:1rem;margin-top:1rem;">';

comparisonList.forEach(item=>{
html += `<div style="padding:1rem;background:#fff;border-radius:8px;">
<strong>${item.name}</strong><br>
<span style="font-size:1.5rem;color:#2d5016;">₹${item.price.toLocaleString('en-IN')}</span>
</div>`;
});

html += '</div>';
document.getElementById('priceDisplay').innerHTML = html;

}


function showWithTax(){

if(comparisonList.length === 0) return;

let html = '<h4>Prices with 18% GST</h4><div style="display:grid;gap:1rem;margin-top:1rem;">';

comparisonList.forEach(item=>{
const withTax = Math.round(item.price * 1.18);
html += `<div style="padding:1rem;background:#fff;border-radius:8px;">
<strong>${item.name}</strong><br>
<span style="font-size:1.5rem;color:#2d5016;">₹${withTax.toLocaleString('en-IN')}</span>
<span style="font-size:0.9rem;color:#666;display:block;">Includes GST</span>
</div>`;
});

html += '</div>';
document.getElementById('priceDisplay').innerHTML = html;

}


function showWithInsurance(){

if(comparisonList.length === 0) return;

let html = '<h4>Prices with Insurance (3% of base price)</h4><div style="display:grid;gap:1rem;margin-top:1rem;">';

comparisonList.forEach(item=>{
const insurance = Math.round(item.price * 0.03);
const total = item.price + insurance;
html += `<div style="padding:1rem;background:#fff;border-radius:8px;">
<strong>${item.name}</strong><br>
<span style="font-size:1.5rem;color:#2d5016;">₹${total.toLocaleString('en-IN')}</span>
<span style="font-size:0.9rem;color:#666;display:block;">Insurance: ₹${insurance.toLocaleString('en-IN')}</span>
</div>`;
});

html += '</div>';
document.getElementById('priceDisplay').innerHTML = html;

}


// ⭐ FIXED EMI CALCULATOR
function calculateEMI(){

const loan=parseFloat(document.getElementById('loanAmount').value);
const rate=parseFloat(document.getElementById('interestRate').value);
const tenure=parseInt(document.querySelector('input[name="tenure"]:checked').value);

if(!loan||!rate){
alert('Please enter valid values');
return;
}

const r=rate/12/100;
const emi=loan*r*Math.pow(1+r,tenure)/(Math.pow(1+r,tenure)-1);
const totalPayment=emi*tenure;
const totalInterest=totalPayment-loan;

// Update result fields
document.getElementById('monthlyEmi').textContent=
`₹${Math.round(emi).toLocaleString('en-IN')}`;

document.getElementById('totalInterest').textContent=
`₹${Math.round(totalInterest).toLocaleString('en-IN')}`;

document.getElementById('totalAmount').textContent=
`₹${Math.round(totalPayment).toLocaleString('en-IN')}`;

// Update chart
const principalPercent=((loan/totalPayment)*100).toFixed(1);
const interestPercent=((totalInterest/totalPayment)*100).toFixed(1);

document.getElementById('principalBar').style.width=principalPercent+'%';
document.getElementById('interestBar').style.width=interestPercent+'%';
document.getElementById('principalPercent').textContent=principalPercent+'%';
document.getElementById('interestPercent').textContent=interestPercent+'%';

// Show result section
document.getElementById('emiResult').style.display='block';

}


// CONTACT FORM
function setupContactForm(){

const form=document.getElementById('contactForm');
if(!form) return;

form.addEventListener('submit',function(e){

e.preventDefault();

alert('Message Sent Successfully!');

form.reset();

});

}