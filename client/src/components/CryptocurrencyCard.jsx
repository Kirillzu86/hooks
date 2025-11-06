import { Card } from "antd";

function CryptocurrencyCard({ currency }) {
  if (!currency) {
    return (
      <Card className="w-80 md:w-96">
        <p className="text-center text-gray-500">Загрузка...</p>
      </Card>
    );
  }

  const price = currency.quote.USD.price.toFixed(2);
  const change24h = currency.quote.USD.percent_change_24h?.toFixed(2) || 0;
  const imgSrc = `https://s2.coinmarketcap.com/static/img/coins/64x64/${currency.id}.png`;

  return (
    <Card
      className="crypto-card shadow-xl border-0 overflow-hidden w-80 md:w-96"
      cover={
        <div className="p-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
          <div className="flex items-center gap-4">
            <img
              className="w-14 h-14 rounded-full border-4 border-white shadow-lg"
              src={imgSrc}
              alt={currency.name}
            />
            <div>
              <h2 className="text-2xl font-bold">{currency.name}</h2>
              <p className="text-sm opacity-90 uppercase tracking-wider">{currency.symbol}</p>
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-5 p-2">
        {/* Цена */}
        <div>
          <p className="text-sm text-gray-500">Текущая цена</p>
          <p className="price-text">${price}</p>
        </div>

        {/* Изменение за 24ч */}
        <div>
          <p className="text-sm text-gray-500">Изменение за 24 часа</p>
          <p className={`text-lg font-semibold ${change24h > 0 ? 'change-positive' : 'change-negative'}`}>
            {change24h > 0 ? '↑' : '↓'} {Math.abs(change24h)}%
          </p>
        </div>

        {/* Рыночная капитализация */}
        <div>
          <p className="text-sm text-gray-500">Рыночная капитализация</p>
          <p className="text-lg font-medium">
            ${(currency.quote.USD.market_cap / 1_000_000_000).toFixed(2)} млрд
          </p>
        </div>

        {/* Подвал */}
        <div className="pt-4 border-t border-gray-100 text-xs text-gray-400">
          ID: {currency.id} | Обновлено: {new Date(currency.last_updated).toLocaleTimeString()}
        </div>
      </div>
    </Card>
  );
}

export default CryptocurrencyCard;