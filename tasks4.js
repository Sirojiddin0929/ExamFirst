function Isomorphic(str1, str2) {
  if (str1.length !== str2.length) return false
  let obj1 = {}, obj2 = {}
  for (let i = 0; i < str1.length; i++) {
    let a = str1[i], b= str2[i]
    if ((obj1[a] && obj1[a] !== b) || (obj2[b] && obj2[b] !== a)) {
      return false
    }
    obj1[a] = b
    obj2[b] = a
  }
  return true
}
console.log(Isomorphic("egg","add"))
