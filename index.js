// let ism = "Ali"; // String
// let yosh = 2.2; // Number
// let talabami = true; // Boolean
// let manzil; // Undefined
// let qiymat = null; // Null
// let id = Symbol("id"); // Symbol
// // let kattaSon = 9999999999999999n; // BigInt

// console.log( typeof ism);
// console.log(typeof yosh);
// console.log(typeof talabami);
// console.log(typeof manzil);
// console.log( typeof qiymat);
// console.log( typeof id);

// alert("Salom, dunyo!");
// alert("Bu JavaScript alert oynasi!");

// let son1 = Number(prompt("1-son kiriting "));
// let son2 = Number(prompt("2-son kiriting "));
// // let son3 = Number(prompt("3-son kiriting"));

// console.log(son1 * son1 * son1 * (son2 * son2 * son2));

// let fullName = "usmon Nosir"  // camel case

// let FullName = "Qodirov Sardor"  // pascal case

// let full_name = "Asadov Asad"  //snake case

// let fullname = "Nosirov Usmon"  // kebeb case  //  mumkun emas

// alert((son1+son2+son3)/3)
// alert(ism)
// let ism = prompt("Ismingizni kiriting:");
// alert("Salom, " + ism + "!");

// // Default qiymat bilan:
// let yosh = prompt("Yoshingiz nechada?", "18");
// alert("Siz " + yosh + " yoshdasiz!");

// // prompt() - har doim string (matn) qaytaradi.
// // Agar sizga raqam kerak bo‘lsa, uni Number() orqali o‘zgartirish kerak:
// let a = Number(prompt("Biror son kiriting:"));
// alert(a + 5);

// let b = 55;

// b = 42;

// console.log(b);

// const c = 100;
// c = 200;
// console.log(c);

// let a = prompt("Ismingizni kiriting:", "Ali");
// let b = prompt("Yoshingizni kiriting:", "20");
// let c = (prompt("Amalni tanlang: +, -, *, /", "+"));
// let a = Number(prompt(" sonni kiriting:"));
// let b = Number(prompt(" sonni kiriting:"));
// let c = Number(prompt(" sonni kiriting:"));

// alert("Natija: " + " " + ((a + b + c)/3));

// if (c === "+") {
//     alert(a + b);
// }
// if (c === "-") {
//     alert(a - b);
// }
// if (c === "*") {
//     alert(a * b);
// }
// if (c === "/") {
//     alert(a / b);
// }

// let str1 = "sdfdsfsdfsd";      // qo'shtirnoq bilan
// let str2 = 'World';      // yakkalik tirnoq bilan

// let str3 = `Hello World   ${str1} `; // backtick bilan (template literal)

// console.log(str3);

//( + )   operatori yordamisas stringlarni  qoshish
// var a = 6;

// if (a > 5) {
//   var a = "togri";
//   console.log(a);
// }
// console.log(a);

// let ism = "Ali";
// let familiya = "Ismoilov";
// let fullName = ism + " " + familiya;
// console.log(fullName); // "Ali Ismoilov"

// // Template iteral usuli  `${ } `bilan

// let yosh = 20;
// let matn = `Mening ismim ${ism}, yoshim ${yosh} da.`;
// console.log(matn);

// `.concat()` metodi orqali:

// let greeting = "ssssssssssssssss"
// console.log(`${greeting}          Dunyo        `); // "Salom Dunyo!"

// let x = 5; //number
// let y = '5'; //string

// // console.log(x == y);  // == Qiymat tengmi (type e'tiborsiz)? true
// // console.log(x === y); // === Qiymat va tur (type) ham tengmi? false
// // console.log(x != y);  // != Qiymat teng emasmi (type e'tiborsiz)? false
// // console.log(x !== y); // !== Qiymat yoki tur teng emasmi? true
// console.log(x > 3);   // > Kattami? true
// console.log(x < 10);  // < Kichikmi? true
// console.log(x >= 5);  // >= Katta yoki tengmi? true
// console.log(x <= 4);  // <= Kichik yoki tengmi? false

// let a = 10;
// let b = 3;

// console.log(a + b); // ➕ Qo‘shish: natija = 13
// console.log(a - b); // ➖ Ayirish: natija = 7
// console.log(a * b); // ✖️ Ko‘paytirish: natija = 30
// console.log(a / b); // ➗ Bo‘lish: natija = 3.3333...
// console.log(a % b); // 🔢 Qoldiq olish (modulus): natija = 1
// console.log(a ** b); // ⏫ Darajaga ko‘tarish: 10^3 = 1000
// console.log(++a); // ➕1 oldindan oshirish (prefix): a endi 11 bo‘ladi
// console.log(b++); // ➕1 keyin oshirish (postfix): b avval 3, keyin 4 bo‘ladi
// console.log(--a); // ➖1 oldindan kamaytirish: a endi 10 bo‘ladi
// console.log(b--); // ➖1 keyin kamaytirish: b avval 4, keyin 3 bo‘ladi

// let num = 10;

// num = 5;      // = Oddiy tayinlash: num = 5
// num += 3;  /   // += Qo‘shib tayinlash: num = num + 3 → 8
// num -= 2;     // -= Ayirib tayinlash: num = num - 2 → 6
// num *= 4;     // *= Ko‘paytirib tayinlash: num = num * 4 → 24
// num /= 6;     // /= Bo‘lib tayinlash: num = num / 6 → 4
// num %= 3;     // %= Qoldiqni tayinlash: num = num % 3 → 1
// num **= 2;    // **= Darajaga ko‘tarib tayinlash: num = num ** 2 → 1^2 = 1

// console.log(num);

// 1️⃣ Oddiy if — shart TRUE bo‘lsa, kod ishlaydi
// let age = 15;

// if (age >= 18) {
//   console.log("Siz voyaga yetgansiz ✅ Pasporti bor");
// } else if (age >= 16) {
//   console.log("Siz voyaga yetmagansiz ✅  Pasporti bor");
// } else {
//   console.log("Siz voyaga yetmagansiz ❌  Pasport yoq");
// }

// // 2️⃣ if / else — agar shart bajarilmasa, boshqa kod ishlaydi
// let number = 10;
// if (number > 15) {
// console.log("Son 15 dan katta");
// } else {
// console.log("Son 15 dan kichik yoki teng");
// }

// // 3️⃣ if / else if / else — bir nechta shartlarni ketma-ket tekshirish
// let temp = 30;
// if (temp > 35) {
// console.log("Juda issiq ☀️");
// } else if (temp >= 25) {
// console.log("Yoqumli havo 😊");
// } else if (temp >= 10) {
// console.log("Salqin 🌤️");
// } else {
// console.log("Sovuq ❄️");
// }

// // 4️⃣ Nested (ichma-ich) if — if ichida yana if
// let user = "admin";
// let password = "1234";
// if (user === "admin") {
// if (password === "1234") {
// console.log("Xush kelibsiz, admin! 👑");
// } else {
// console.log("Parol noto‘g‘ri ❌");
// }
// } else {
// console.log("Foydalanuvchi topilmadi ❗");
// }

// // 5️⃣ Ternary operator (if/else qisqa yozilishi)
// let score = 75;
// let result = score >= 60 ? "Imtihondan o'tdi ✅" : "Imtihondan yiqildi ❌";
// console.log(result);

// // 6️⃣ Boolean qiymatlar bilan ishlash
// let isOnline = true;
// if (isOnline) {
// console.log("Foydalanuvchi onlayn 💬");
// } else {
// console.log("Foydalanuvchi oflayn 🚫");
// }

// // 7️⃣ Son musbat, manfiy yoki nol ekanini aniqlash
// let num = -5;
// if (num > 0) {
// console.log("Musbat son ➕");
// } else if (num < 0) {
// console.log("Manfiy son ➖");
// } else {
// console.log("Bu nol 🔵");
// }

// // 8️⃣ Juft yoki toq son aniqlash
// let x = 11;
// if (x % 2 === 0) {
// console.log("Juft son ⚙️");
// } else {
// console.log("Toq son 🔩");
// }

// // 9️⃣ Foydalanuvchi yoshini tekshirish
// let userAge = 17;
// if (userAge >= 18) {
// console.log("Kirish mumkin ✅");
// } else {
// console.log("Kirish mumkin emas ❌");
// }

// // 🔟 Bahoga qarab izoh beruvchi dastur
// let grade = 86;
// if (grade >= 90) {console.log("A — A'lo!");}

// else if (grade >= 80) {console.log("B — Yaxshi!");}

//  else if (grade >= 70) {console.log("C — Qoniqarli");}

// else {console.log("F — Yiqildingiz ❌");}

// let a = 10
// let b = 5

// if (condition) {
//     console.log();
// }

// let a = "Salom, Dunyo!"

// let b

// console.log(a)
// console.log(b)

// 1            19           100

// let son = 3.45345345345

// console.log(Math.floor(son));   
// console.log(Math.round(son));
// console.log(Math.ceil(son));
// floor
// round
// ceil

const kompyuterOylaganSon = Math.floor(Math.random() * 100) + 1;

// console.log(kompyuterOylaganSon);
let urunishlar = 0;
let topildi = false;

alert("1 dan 100 gacha son oyladim topinglar");

while (topildi === false) {
  let taxmin = Number(prompt("Son kiriting"));

  urunishlar++;

  if (taxmin === kompyuterOylaganSon) {
    alert(
      "Siz togri topdingiz" + " " + taxmin + " " + urunishlar + " urunishda",
    );
    topildi = true;
  } else if (taxmin > kompyuterOylaganSon) {
    alert(taxmin + " " + "dan kichikroq son ayting");
  } else if (taxmin < kompyuterOylaganSon) {
    alert(taxmin + " " + "dan kattaroq son ayting");
  }
}

// function rangniOzgartir() {
//   document.body.style.backgroundColor = "yellow";
//   alert("Chiroq yondi! 💡");
// }
// rangniOzgartir();
// let ochko = 0;

// function sehrliHarakat() {
//   // 1. Tasodifiy rang yaratish
//   const ranglar = [
//     "#FF5733",
//     "#33FF57",
//     "#3357FF",
//     "#F333FF",
//     "#FFD700",
//     "#00FFFF",
//   ];
//   const tasodifiyRang = ranglar[Math.floor(Math.random() * ranglar.length)];

//   // 2. Sayt rangini o'zgartirish
//   document.body.style.backgroundColor = tasodifiyRang;

//   // 3. Ballarni hisoblash
//   ochko = ochko + 1;
//   document.getElementById("ball").innerText = ochko;

//   // 4. Shartli operator (if/else)
//   if (ochko === 10) {
//     document.getElementById("yozuv").innerText = "Siz JS ustasisiz! 🏆";
//     alert("Tabriklaymiz! 10 ball to'pladingiz!");
//   }
// }
