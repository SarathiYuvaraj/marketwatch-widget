MarketWatch Widget
Overview

This project implements a real-time MarketWatch dashboard using React and TypeScript. The widget simulates a live financial data feed, visualizes recent price trends, and applies client-side business logic for alerts and trend detection.

Folder Structure

marketwatch-widget
│
├── node_modules
│
├── public
│
├── src
│   │
│   ├── components
│   │   │
│   │   ├── MarketWatchStyles
│   │   │   └── MarketWatchStyles.css
│   │   │
│   │   ├── Controls.tsx
│   │   ├── MarketWatchWidget.css
│   │   ├── MarketWatchWidget.tsx
│   │   ├── PriceChart.tsx
│   │   └── TrendIndicator.tsx
│   │
│   ├── services
│   │   └── Pricefeedservice.ts
│   │
│   ├── types
│   │
│   ├── App.css
│   ├── App.test.tsx
│   ├── App.tsx
│   ├── index.css
│   └── index.tsx
│
├── package.json
├── tsconfig.json
└── README.txt

Tech stack - React, TypeScript, CSS, Recharts.

Managing the Asynchronous Data Stream
Mock Data Feed

A client-side service called PriceFeedService is used to simulate a WebSocket-style data stream. The service generates a random price value between 100.00 and 200.00 at a fixed interval of two seconds using setInterval.

The service exposes methods to subscribe and unsubscribe to the data stream, as well as start and stop the feed. This design cleanly separates data generation from UI logic.

Subscription Lifecycle Management

The main dashboard component subscribes to the price feed inside a React useEffect hook. When the component unmounts, the subscription is removed and the interval is cleared.

This approach ensures that no background timers continue running after the component is unmounted and prevents memory leaks.

useEffect(() => {
  feed.subscribe(handlePrice);
  feed.start();

  return () => {
    feed.unsubscribe(handlePrice);
    feed.stop();
  };
}, [handlePrice]);

Pause and Resume Behavior

The Pause and Resume functionality controls the data stream by stopping and restarting the interval. When resumed, the widget continues receiving new price updates instead of replaying missed data.

This behavior reflects real-world trading dashboards, where paused streams typically resume with live data rather than historical replay.

Chart Performance Trade-offs
Limited Data Window

The chart displays only the most recent 30 price updates, representing approximately one minute of data. Older values are discarded as new values arrive.

This decision ensures predictable memory usage and consistent rendering performance. The trade-off is that long-term historical data is not displayed.

Rendering Optimization

To minimize unnecessary re-renders, child components such as the chart, controls, and trend indicator are memoized using React.memo. The price update handler is memoized using useCallback.

As a result, only the components directly affected by new price updates are re-rendered.

Charting Library Selection

Recharts was chosen for its responsive container support, smooth animations, and minimal setup requirements. While a custom SVG-based chart could provide slightly better performance, Recharts offers a balanced trade-off between development speed, readability, and performance.

Animation and Update Frequency

The chart uses smooth line animations while maintaining a moderate update frequency of two seconds. This avoids unnecessary CPU and GPU load while still providing a clear and fluid visual experience.

Summary

The asynchronous data stream is handled through a subscription-based service that cleanly separates data generation from presentation. Chart performance is optimized by limiting the data window and memoizing components. The overall design prioritizes clarity, maintainability, and realistic dashboard behavior.