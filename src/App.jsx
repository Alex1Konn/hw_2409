import './App.css';

// Переменная вне компонента (общая для всех рендеров)
let clickCount = 0;

function App() {

  // 1. Обработчик клика
  const handleClick = () => {
    clickCount++;
    console.log('Нажатий:', clickCount);
  };

  // 2. Обработчик ввода текста
  const handleInputChange = (event) => {
    console.log('Текущий ввод:', event.target.value);
  };

  // 3. Обработчик наведения мыши
  const handleMouseOver = () => {
    console.log('Мышь наведена!');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Практика событий в React</h1>

      {/* Задание 1: Кнопка-счетчик */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={handleClick}>Нажми меня</button>
        <p>Количество нажатий смотрите в консоли</p>
      </div>

      {/* Задание 2: Поле ввода */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Введите имя" 
          onChange={handleInputChange} 
        />
        <p>Смотрите имя в консоли</p>
      </div>

      {/* Задание 3: Наведение мышки */}
      <div 
        className="highlight" 
        onMouseOver={handleMouseOver}
        style={{ cursor: 'pointer', display: 'inline-block' }}
      >
        Наведи на меня
      </div>
    </div>
  );
}

export default App;