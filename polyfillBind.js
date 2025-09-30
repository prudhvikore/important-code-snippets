Function.prototype.myBind = function (...args1) {
    let fun = this
    return function (...args2) {
        fun.apply(args1[0],[...args1.slice(1),...args2])
    }
}

let obj = {
    fname : "Prudhvi",
    lname : "Kore"
}

function fullName(city,state) {
    console.log(`${this.fname} ${this.lname} is from ${city}, ${state}`)
}

fullName.myBind(obj,"Hyderabad")("Telangana")




// Function.prototype.myBind= function (...args1) {
//     const fun = this
//     return function (...args2) {
//         fun.apply(args1[0],[...args1.slice(1),...args2])
//     }
// }


let debounce = function (fn,delay) {
    let lastCall = 0
    return function (input) {
        console.log(input)
        const now= Date.now()
        if(now-lastCall > delay) {
            lastCall=now
            fn(input)
        } else {
            return
        }
    }
}


const keyPress = function (input) {
    console.log("key pressed -> ",input)
}

const debouncedKeyPress = debounce(keyPress,0.1)
