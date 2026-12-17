// მეგობრები რესტორნის ანგარიშს ინაწილებენ

const billText = "137"; // ანგარიში ტექსტად მოდის, თითქოს ფორმიდან
const friends = 4;      // მეგობრების რაოდენობა
const wallet = 50;      // რამდენი ფულია ერთი მეგობრის საფულეში

// ტექსტის რიცხვად გადაქცევა
const bill = Number(billText);

// ნაშთი და თითოეულის მთელი წილი
const remainder = bill % friends;
const share = (bill - remainder) / friends;

console.log("ანგარიში:", bill);
console.log("თითოეული იხდის:", share);
console.log("რჩება:", remainder);

// კი/არა შემოწმებები
console.log("თანაბრად იყოფა?", remainder === 0);
console.log("მეგობრების რაოდენობა ლუწია?", friends % 2 === 0);
console.log("მეგობრების რაოდენობა კენტია?", friends % 2 === 1);

// ორი პირობა ერთად: საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია
console.log("შეუძლია გადახდა?", wallet >= share && bill > 0);

// აჩვენებს NaN-ს (Not a Number), რადგან "ten" სიტყვაა
// და Number() მას რიცხვად ვერ გადააქცევს
console.log(Number("ten"));