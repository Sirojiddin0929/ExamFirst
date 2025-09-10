function formatstr(str) {
    let a=str.split("")
    if(a.every((x)=>/[a-z]/.test(x) || /[A-Z]/.test(x))){
        if (str.length < 8) {
            return "error: 8 tadan kam harf kiritildi";
        }
        return str.slice(0,2).toUpperCase() + 
         str.slice(2, -2) + 
         str.slice(-2).toUpperCase();
    }
    return false
    
}
console.log(formatstr("112vascript"))
console.log(formatstr("java"))
console.log(formatstr("javascript"))
