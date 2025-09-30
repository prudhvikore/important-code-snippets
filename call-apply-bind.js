let obj1 = {
  fname: "prudhvi",
  lname: "kore",
  fullName: function (lname) {
    return `${this.fname} ${lname} `;
  }
};

let obj2 = {
  fname: "cf",
};

const call = obj1.fullName.call(obj2,"kore");
console.log(call);

const apply = obj1.fullName.apply(obj2,["kore"]);
console.log(apply);

const bind = obj1.fullName.bind(obj2,"kore");
console.log(bind());