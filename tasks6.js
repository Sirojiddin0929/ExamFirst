function findMajorityElement(arr){
    let obj={}
    for(let i of arr){
        obj[i]=(obj[i]||0)+1
    }
    let Arr=[]
    for(let i in obj){
        Arr.push(obj[i])
    }
    let c=Math.max(...Arr)
    for(let i in obj){
        if(c>(arr.length/2)){
            if(c==obj[i]){
                return i
            }
        }
        else{
            return "Uzunlik yetmaydi"
        }

    }


}
console.log(findMajorityElement([3, 3, 4, 2, 3, 3, 3]))