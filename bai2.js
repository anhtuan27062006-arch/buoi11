
// Khai báo hai biến dạng chuỗi
let a = "15";
let b = "4";

// In kết quả trước khi ép kiểu
console.log("Trước khi ép kiểu:", a + b);

// Ép kiểu chuỗi sang số
let numA = Number(a);
let numB = Number(b);

// Thực hiện các phép toán
console.log("Tổng:", numA + numB);
console.log("Hiệu:", numA - numB);
console.log("Tích:", numA * numB);
console.log("Thương:", numA / numB);
console.log("Phần dư:", numA % numB);

// So sánh hai số
console.log("a > b:", numA > numB);
console.log("a < b:", numA < numB);
console.log("a == b:", numA == numB);
console.log("a != b:", numA != numB);
