function frequency(arr){
    let obj={}
    for(let i of arr){
        obj[i]=(obj[i]|| 0)+1
    }
    return arr.sort((a,b)=>obj[b]-obj[a]|| a-b)

}
console.log(frequency([4,1,2,1,2,3,3,3]))