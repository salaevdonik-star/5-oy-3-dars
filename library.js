// Kutubxona ma'muriyati

// Ma'lumotlar bazasini yaratish va tanlash
use Bookstore

// Kolleksiyalarni yaratish
db.createCollection("books")
db.createCollection("authors")
db.createCollection("members")
db.createCollection("orders")

// Hujjatlar qo'shish

// Kitoblar
db.books.insertMany([
  { nomi: "O'tkan kunlar", muallif: "Abdulla Qodiriy", janr: "Roman", yil: 1925, nusxalar: 15 },
  { nomi: "Mehrobdan chayon", muallif: "Abdulla Qodiriy", janr: "Roman", yil: 1929, nusxalar: 10 },
  { nomi: "Sarob", muallif: "Abdulla Qahhor", janr: "Qissa", yil: 1943, nusxalar: 8 },
  { nomi: "Shum bola", muallif: "G'afur G'ulom", janr: "Hikoya", yil: 1936, nusxalar: 12 }
])

// Mualliflar
db.authors.insertMany([
  { ismi: "Abdulla Qodiriy", tugilgan_yil: 1894, janr: "Roman" },
  { ismi: "Abdulla Qahhor", tugilgan_yil: 1907, janr: "Qissa" },
  { ismi: "G'afur G'ulom", tugilgan_yil: 1903, janr: "Hikoya" }
])

// A'zolar
db.members.insertMany([
  { ismi: "Ali Karimov", yoshi: 25, azo_sanasi: new Date("2023-01-15") },
  { ismi: "Zulfiya Rahimova", yoshi: 32, azo_sanasi: new Date("2022-06-10") },
  { ismi: "Jasur Toshmatov", yoshi: 19, azo_sanasi: new Date("2024-03-20") },
  { ismi: "Malika Yusupova", yoshi: 28, azo_sanasi: new Date("2023-11-05") }
])

// Buyurtmalar
db.orders.insertMany([
  { azo_ismi: "Ali Karimov", kitob_nomi: "O'tkan kunlar", sana: new Date("2024-04-01"), soni: 2 },
  { azo_ismi: "Zulfiya Rahimova", kitob_nomi: "Sarob", sana: new Date("2024-04-05"), soni: 1 },
  { azo_ismi: "Ali Karimov", kitob_nomi: "Shum bola", sana: new Date("2024-04-10"), soni: 3 },
  { azo_ismi: "Jasur Toshmatov", kitob_nomi: "O'tkan kunlar", sana: new Date("2024-04-12"), soni: 1 },
  { azo_ismi: "Malika Yusupova", kitob_nomi: "Mehrobdan chayon", sana: new Date("2024-04-15"), soni: 2 }
])

// Operatsiyalar va so'rovlar

// Kitob qidiruv - muallif bo'yicha
db.books.find({ muallif: "Abdulla Qodiriy" })

// Kitob qidiruv - janr bo'yicha
db.books.find({ janr: "Roman" })

// Yangi a'zo qo'shish (mavjudligini tekshirib)
let mavjud = db.members.findOne({ ismi: "Bobur Nazarov" })
if (!mavjud) {
  db.members.insertOne({
    ismi: "Bobur Nazarov",
    yoshi: 22,
    azol_sanasi: new Date()
  })
  print("Yangi a'zo qo'shildi")
} else {
  print("Bu a'zo allaqachon mavjud")
}

// Buyurtma qilish (a'zo va kitob mavjudligini tekshirib)
let azo = db.members.findOne({ ismi: "Ali Karimov" })
let kitob = db.books.findOne({ nomi: "Sarob" })

if (azo && kitob && kitob.nusxalar > 0) {
  db.orders.insertOne({
    azo_ismi: azo.ismi,
    kitob_nomi: kitob.nomi,
    sana: new Date(),
    soni: 1
  })
  print("Buyurtma qabul qilindi")
} else {
  print("Xato: a'zo, kitob yoki nusxa topilmadi")
}

// Hisobot va ko'rsatkichlar

// Eng ko'p buyurtma qilingan kitoblar
db.orders.aggregate([
  { $group: { _id: "$kitob_nomi", jami_buyurtma: { $sum: "$soni" } } },
  { $sort: { jami_buyurtma: -1 } },
  { $limit: 5 }
])

// Yosh bo'yicha a'zolar statistikasi
db.members.aggregate([
  { $group: { _id: "$yoshi", soni: { $sum: 1 } } },
  { $sort: { _id: 1 } }
])

// Kitoblarni janr bo'yicha ajratish
db.books.aggregate([
  { $group: {
    _id: "$janr",
    kitoblar_soni: { $sum: 1 },
    nomlar: { $push: "$nomi" }
  }}
])

// Qo'shimcha topshiriqlar

// Jami a'zolar soni
db.members.countDocuments()

// Eng faol a'zo
db.orders.aggregate([
  { $group: { _id: "$azo_ismi", jami: { $sum: "$soni" } } },
  { $sort: { jami: -1 } },
  { $limit: 1 }
])