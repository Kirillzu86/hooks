import React, { useEffect, useState } from 'react';
import { MailOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import axios from 'axios';
import CryptocurrencyCard from './components/CryptocurrencyCard';
import { Spin } from 'antd';

const App = () => {
  const [currencies, setCurrencies] = useState([])
  const [currencyId, setCurrencyId] = useState(1)
  const [currencyData, setCurrencyData] = useState(null)

  // Загружаем криптовалюты с бэкенда
  const fetchCurrencies = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/cryptocurrencies/');
      console.log('Ответ от сервера:', response.data);
      setCurrencies(response.data); // сохраняем крипты в state
    } catch (error) {
      console.error('Ошибка при загрузке:', error);
    }
  };

  const fetchCurrency = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/cryptocurrencies/${currencyId}`);
      setCurrencyData(response.data)
    } catch (error) {
      console.error('Ошибка при загрузке:', error);
    }
  };


  useEffect(() => {
    fetchCurrencies();
  }, []);

  useEffect(() => {
    setCurrencyData(null)
    fetchCurrency();
  }, [currencyId]);

  // Создаём элементы меню на основе данных
  const items = [
    {
      key: 'sub1',
      icon: <MailOutlined />,
      label: 'Список Криптовалют',
      children: currencies.map((coin) => ({
        key: coin.id.toString(),
        label: coin.name, // отображаем имя криптовалюты
      })),
    },
  ];

  const onClick = (e) => {
    setCurrencyId(e.key)
  };

  return (
  <div className="app-container">
    <Menu
      onClick={onClick}
      defaultSelectedKeys={['1']}
      defaultOpenKeys={['sub1']}
      mode="inline"
      items={items}
      className="sidebar"
    />

    <div className="card-wrapper flex-1 flex items-center justify-center">
      {currencyData ? (
        <div className="crypto-card">
          <CryptocurrencyCard currency={currencyData} />
        </div>
      ) : (
        <div className="loading-spinner">
          <Spin size="large" />
          <p className="text-gray-500 mt-2">Загрузка данных...</p>
        </div>
      )}
    </div>
  </div>
);
};

export default App;