function keyPress(input) {
    console.log(input)
}

function debounce(fn,delay) {
    let timer
    return function (input) {
        clearTimeout(timer)
        timer = setTimeout(()=> {
            fn(input)
        },delay)
    }
}

let debouncedfun = debounce(keyPress,500)
// debouncedfun("h")
// debouncedfun("he")
// debouncedfun("hel")
// debouncedfun("hell")
// debouncedfun("hello")


function throttle (fn,delay) {
    let lastCall = 0
    return function(input) {
        let now = Date.now()
        if (now-lastCall>delay) {
            lastCall = now
            fn(input)
        } else {
            return
        }
    }
}

let throttledfun = throttle(keyPress,500)
throttledfun("h")
throttledfun("he")
throttledfun("hel")
throttledfun("hell")
throttledfun("hello")
