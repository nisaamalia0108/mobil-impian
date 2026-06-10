const mobil = [
  "Toyota Supra",
  "Honda Civic Type R",
  "Nissan GTR R35",
  "BMW M4",
  "Mercedes-Benz AMG GT"
];

console.log("=== DAFTAR MOBIL IMPIAN ===");

mobil.forEach((item, index) => {
  console.log(`${index + 1}. ${item}`);
});