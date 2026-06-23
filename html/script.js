const root = document.getElementById("root");

async function getData() {
    try {
        const data = await fetch("https://dummyjson.com/products");
        const res = await data.json();
        console.log(data);
    }
    catch (err) {
        console.log(err);
    }
    const ans = getData();
    console.log(ans);
    getData();
}
main();