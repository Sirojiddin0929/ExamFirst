function hoursBetween(day1, day2) {
  let d1 = new Date(day1)
  let d2 = new Date(day2)
  if (isNaN(d1) || isNaN(d2)) {
    return "Kiritilgan sana noto'g'ri formatda"
  }
  let a = Math.abs(d2 - d1)
  return a/ (1000 * 60 * 60) + " soat vaqt bor"
}
console.log(hoursBetween("2023-10-25", "2023-10-27"))

