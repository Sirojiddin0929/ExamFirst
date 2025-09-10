function findCommonElements(arr1,arr2){
    let arr=[]
    for(let i of arr2){
        if(arr1.includes(i)){
            arr.push(i)

        }
    }
    return arr
    
}
console.log(findCommonElements([1,2,3,4,6],[9,6,3,4,10,12,13]))