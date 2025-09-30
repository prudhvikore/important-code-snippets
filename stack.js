//Implementing stack flow using one queue and 2 queues.


var MyStack = function() {
    this.q=[]
};

/** 
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function(x) {
    this.q.push(x)
};

/**
 * @return {number}
 */
MyStack.prototype.pop = function() {
    let val
    let length = this.q.length
    for(let i=0;i<length;i++) {
        if (i === length-1) {
            val = this.q.shift()
        } else {
            this.q.push(this.q.shift())
        }
    }
    return val

};

/**
 * @return {number}
 */
MyStack.prototype.top = function() {
    let val
    let length = this.q.length
    for(let i=0;i<length;i++) {
        if (i === length-1) {
            val = this.q.shift()
            this.q.push(val)
        } else {
            this.q.push(this.q.shift())
        }
    }
    return val
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function() {
    return this.q.length === 0
};



var obj = new MyStack();
obj.push(1);
obj.push(2);
var param_2 = obj.pop();

/** 
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */

// var MyStack = function () {
//   this.q1 = [];
//   this.q2 = [];
// };

// /**
//  * @param {number} x
//  * @return {void}
//  */
// MyStack.prototype.push = function (x) {
//   this.q1.push(x);
// };

// /**
//  * @return {number}
//  */
// MyStack.prototype.pop = function () {
//   let val;
//   let length = this.q1.length
//   for (let i = 0; i < length; i++) {
//     if (i === length - 1) {
//       val = this.q1.shift();
//       console.log(val);
//     } else {
//         let popped = this.q1.shift()
//         console.log(popped)
//       this.q2.push(popped);
//     }
//   }
//   console.log("q1->",this.q1)
//   console.log("q2->",this.q2)
//   this.q1 = this.q2;
//   this.q2 = [];
//   console.log("val->", val);
//   return val;
// };

// /**
//  * @return {number}
//  */
// MyStack.prototype.top = function () {};

// /**
//  * @return {boolean}
//  */
// MyStack.prototype.empty = function () {
//   return this.q1.length === 0;
// };

// var obj = new MyStack();
// obj.push(1);
// obj.push(2);
// var param_2 = obj.pop();

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
