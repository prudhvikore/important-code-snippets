function debounce(fn,delay){
  let timer
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(()=>{
      fn(...args)
    },delay)
  }
}

function keyPress(input) {
  console.log(input)
}

let debouncedFunc = debounce(keyPress,500)

// debouncedFunc("h")
// debouncedFunc("he")
// debouncedFunc("hel")
// debouncedFunc("hell")
// debouncedFunc("hello")


function throttle (fn,delay) {
  let lastCall = 0
  return function(...args) {
    let now = Date.now()
    console.log(now-lastCall)
    if (now-lastCall > delay) {
      lastCall = now
      fn(...args)
    } else {
      return
    }
  }
}

function sendMessage (input) {
  console.log(input)
}

let slowedMsg = throttle(sendMessage,0.5)

slowedMsg("h")
slowedMsg("he")
slowedMsg("hel")
slowedMsg("hell")
slowedMsg("hello")