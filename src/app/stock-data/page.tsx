const stockData = [
  { symbol: "AAPL", price: 150.25, change: 2.50 },
  { symbol: "GOOGL", price: 2750.75, change: -10.50 },
  { symbol: "MSFT", price: 300.50, change: 1.75 },
  { symbol: "AMZN", price: 3400.00, change: 25.00 },
];

export default function StockDataPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Stock Data</h1>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="border-b p-2">Symbol</th>
            <th className="border-b p-2">Price</th>
            <th className="border-b p-2">Change</th>
          </tr>
        </thead>
        <tbody>
          {stockData.map((stock) => (
            <tr key={stock.symbol}>
              <td className="border-b p-2">{stock.symbol}</td>
              <td className="border-b p-2">{stock.price}</td>
              <td className={`border-b p-2 ${stock.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                {stock.change}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
