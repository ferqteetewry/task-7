var names  = ["لابتوب", "موبايل", "سماعة", "ماوس", "كيبورد"];
var prices = [15000, 8000, 500, 250, 400];

function showProducts() {
  for (var i = 0; i < names.length; i++) {
    console.log(i + " - " + names[i] + " : " + prices[i] + " جنيه");
  }
}

function addProduct() {
  var name  = prompt("اكتب اسم المنتج:");
  var price = Number(prompt("اكتب سعر المنتج:"));
  names.push(name);
  prices.push(price);
  showProducts(); // النتيجة في الكونسول
}
addProduct();

function updateProduct() {
  var index    = Number(prompt("اكتب رقم المنتج اللي عايز تعدله:"));
  var newName  = prompt("اكتب الاسم الجديد:");
  var newPrice = Number(prompt("اكتب السعر الجديد:"));
  names[index]  = newName;
  prices[index] = newPrice;
  showProducts(); // النتيجة في الكونسول
}
updateProduct();

function deleteProduct() {
  var index = Number(prompt("اكتب رقم المنتج اللي عايز تحذفه:"));
  names.splice(index, 1);
  prices.splice(index, 1);
  showProducts(); // النتيجة في الكونسول
}
deleteProduct();