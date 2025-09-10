function removeKdigits(num, k) {
  let arr = []
  for (let i of num) {
    while (k > 0 && arr.length && arr[arr.length - 1] > i) {
      arr.pop()
      k--
    }
    arr.push(i)
  }
  arr = arr.slice(0, arr.length - k)
  let result = arr.join("").replace(/^0+/, "")
  return result === "" ? "0" : result
}
console.log(removeKdigits("1432219", 3))