function getData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: "홍길동",
        age: 25,
      });
    }, 3000);
  });
}

async function exec() {
  const data = await getData();
  console.log(data);
}

exec();

