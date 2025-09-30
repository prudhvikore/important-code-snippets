var MyQueue = function() {
    this.s1=[]
    this.s2=[]
};

/** 
 * @param {number} x
 * @return {void}
 */
MyQueue.prototype.push = function(x) {
    this.s1.push(x)
};

/**
 * @return {number}
 */
MyQueue.prototype.pop = function() {
    let v
    let n = this.s1.length
    for(let i=0;i<n-1;i++) {
        this.s2.push(this.s1.pop())
    }
    v = this.s1.pop()
    console.log("s1len->",this.s1.length)
    console.log("s2Len->",this.s2.length)
    let m = this.s2.length
    for(let i=0;i<m;i++) {
        this.s1.push(this.s2.pop())
    }
    console.log("s1->",this.s1)
    console.log("s2->",this.s2)

    return v
};

/**
 * @return {number}
 */
MyQueue.prototype.peek = function() {
    let v
    let n = this.s1.length
    for(let i=0;i<n;i++) {
        v = this.s1.pop()
        this.s2.push(v)
    }
    let m = this.s2.length
    for(let i=0;i<m;i++) {
        this.s1.push(this.s2.pop())
    }
    return v
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function() {
    return  this.s1.length===0
};


var obj = new MyQueue()
obj.push(1)
obj.push(2)
obj.push(3)
obj.push(4)
console.log(obj.pop())
obj.push(5)
console.log(obj.pop())
console.log(obj.pop())
console.log(obj.pop())
console.log(obj.pop())



