function rotate(arr,k){
    let newArr=[]
    for(let i=arr.length-k; i<arr.length; i++){
        newArr.push(arr[i])
    }
    for(let i=0; i<arr.length-k; i++){
        newArr.push(arr[i])
    }
    return newArr

}
console.log(rotate([7,3,2,6,8,9,1,2,3,5],5))
