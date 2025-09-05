Архитектура и структура проекта
  •  Технологии: React 18 + TypeScript, React‑Leaflet, Leaflet.
  •  Структура:
-   public/images/... — статичные иконки маркеров (PNG), тень shadow.png.
-   src/types/device.ts — типы IDevice, IDeviceChild.
-   src/data/device.json — данные устройств.
-   src/utils/geo.ts — утилита смещения координаты на расстояние/азимут для children.
-   src/components/DeviceMap.tsx — контейнер карты (MapContainer, TileLayer, рендер маркеров, подготовка иконок).
-   src/components/DeviceMarker.tsx — маркер одного устройства (Popup, dblclick, dragend, рендер children).
Ключевые решения и аргументация
  •  Разделение ответственности:
-   DeviceMap — управляет картой и маппингом devices, собирает Leaflet‑иконки и передаёт в DeviceMarker.
-   DeviceMarker —  рендерит Marker, Popup, события, плюс локально отрисовывает своих детей.
  •  Иконки маркеров:
-   Файлы в public/images → доступ по абсолютным путям /images/...
-   Два подхода рассмотрены; выбран динамический по модели:
  ▪️  model → путь к PNG (basic/advanced/special).
-   Сборка L.Icon в коде с едиными размерами/anchors:
  ▪️  основная: iconSize [25,41], iconAnchor [12,41], popupAnchor [1,-34], shadowSize [41,41]
  ▪️  “маленькая” (для детей): iconSize [18,30], iconAnchor [9,30], popupAnchor [0,-26], shadowSize [30,30]