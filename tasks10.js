function countCharInArray(arr,char){
    let str=""
    for(let i of arr){
        for(let j of i){
            str+=j
        }

    }
    let count=0
    for(let i of str){
        if(i===char){
            count++
        }
    }
    return count

}
console.log(countCharInArray(["hello", "string hello", "world is beautiful"],"e"))