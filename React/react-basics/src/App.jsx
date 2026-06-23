import "./style.css"
const data = [
  {
    title: "Toy car",
    price: 1000,
  },
  {
    title: "Mouse",
    price: 500,
  },
  {
    title: "Pen",
    price: 50,
  },
];

function App() {
  return (
    <div>
      {
        data.map((elem) => {
          return <Card title={elem.title} price={elem.price} />;
        })
      }
    </div>
  );
}

const Card = ({ title, price }) => {
  return (
    <div className="card bg-amber-300 p-6 m-6 border border-brown-600 rounded-xl w-fit">
      <h1>{title}</h1>
      <p>{price}</p>
    </div>
  );
};

export default App;