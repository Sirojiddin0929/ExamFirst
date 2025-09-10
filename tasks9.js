function addElementIndexElements(arr){
    for(let i in arr){
        if(i%2===0){
            arr.push(arr[i])
        }
    }
    return arr
}
console.log(addElementIndexElements([1,2,3,5,6,7,8,9]))