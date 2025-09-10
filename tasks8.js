function email(str) {
  let a = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return a.test(str)
}
console.log(email("hello@loremipsum"))
console.log(email("hello@lorem.ipsum"))
console.log(email("he.llo@loremipsum."))
console.log(email("@hello.loremipsum"))
console.log(email("@helloloremipsum"))
console.log(email("hello.lor@emipsum"))
console.log(email("hello@world.com"))