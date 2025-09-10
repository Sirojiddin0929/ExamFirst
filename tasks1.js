function anagram(arr){
    let map=new Map()
    for(let i of arr){
        let a=i.split("").sort().join("")
        if(!map.has(a)){
            map.set(a,[])
        }
        map.get(a).push(i)
    }
    return Array.from(map.values())


}
console.log(anagram(["bat", "tab", "tap", "pat", "cat"]))
