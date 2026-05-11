function call(num) {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof num === "number") {
        resolve(num);
      } else {
        reject("숫자가 아닙니다");
      }
      resolve("hi");
    }, 3000);
  });

  return promise;
}

const a = call("aa");
a.then((value) => {
  console.log(value);
}).catch((error) => {
  console.log("error" + error);
});
