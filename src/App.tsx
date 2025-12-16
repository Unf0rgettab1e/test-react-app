import React, { useState } from 'react';
import { B24Icon } from '@bitrix24/b24icons-react';
import {
  Bitrix24Icon,
  Bitrix24VirtualWaIcon,
  WebchatIcon,
} from '@bitrix24/b24icons-react/common-service';
import './App.css';

function App() {
  const [selectedIcon, setSelectedIcon] = useState('Button::TariffIcon');

  const testIcons = [
    'Button::TariffIcon',
    'Main::CopilotAiIcon',
    'Main::AiIcon',
    'Actions::Cross20Icon',
    'Animated::LoaderClockIcon',
    'Button::PlusIcon',
    'Button::SearchIcon',
    'Crm::DealIcon',
    'Main::Calendar1Icon',
  ];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🧪 Тестирование @bitrix24/b24icons-react</h1>
        <p>Проверка работы пакета перед публикацией в npm</p>
      </header>

      <section className="test-section">
        <h2>1. Тест компонента B24Icon</h2>
        <div className="icon-selector">
          <label>
            Выберите иконку:
            <select
              value={selectedIcon}
              onChange={(e) => setSelectedIcon(e.target.value)}
              className="icon-select"
            >
              {testIcons.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="icon-display">
          <B24Icon name={selectedIcon} className="test-icon" fallback={<span>Loading...</span>} />
          <code>{selectedIcon}</code>
        </div>
      </section>

      <section className="test-section">
        <h2>2. Тест прямого импорта иконки</h2>
        <div className="icon-display">
          <Bitrix24Icon className="test-icon" />
          <Bitrix24VirtualWaIcon className="test-icon" />
          <WebchatIcon className="test-icon" />
          <code>Bitrix24Icon (common-service)</code>
        </div>
      </section>

      <section className="test-section">
        <h2>3. Тест множественных иконок</h2>
        <div className="icons-grid">
          {testIcons.slice(0, 6).map((icon) => (
            <div key={icon} className="icon-item">
              <B24Icon name={icon} className="test-icon-small" />
              <code className="icon-name">{icon.split('::')[1]}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="test-section">
        <h2>4. Тест с разными размерами и цветами</h2>
        <div className="variants-grid">
          <div className="variant-item">
            <B24Icon name="Button::PlusIcon" className="size-small" />
            <span>Маленький</span>
          </div>
          <div className="variant-item">
            <B24Icon name="Button::PlusIcon" className="size-medium" />
            <span>Средний</span>
          </div>
          <div className="variant-item">
            <B24Icon name="Button::PlusIcon" className="size-large" />
            <span>Большой</span>
          </div>
          <div className="variant-item">
            <B24Icon name="Button::PlusIcon" className="color-blue" />
            <span>Синий</span>
          </div>
          <div className="variant-item">
            <B24Icon name="Button::PlusIcon" className="color-red" />
            <span>Красный</span>
          </div>
          <div className="variant-item">
            <B24Icon name="Button::PlusIcon" className="color-green" />
            <span>Зеленый</span>
          </div>
        </div>
      </section>

      <footer className="app-footer">
        <p>✅ Если все иконки отображаются корректно, пакет готов к публикации</p>
      </footer>
    </div>
  );
}

export default App;
