# Weather Forecast

A small AngularJS weather forecast app powered by OpenWeatherMap.

## Run locally

```bash
npm install
npm start
```

Open <http://localhost:8000/app/index.html>.

The browser app expects an API key in `window.OPENWEATHER_API_KEY`. For local
development, add a `config.local.js` script before `app.js` in
`app/index.html`:

```js
window.OPENWEATHER_API_KEY = 'your-openweathermap-key';
```

Do not commit that file or a real API key. Production deployments should
prefer a server-side proxy so credentials are not exposed to browsers.

## Tests

Run the existing Jasmine/Karma suite with:

```bash
npm test
```

## Project layout

- `app/` - AngularJS application, templates, styles, and local assets
- `rest/response.json` - sample OpenWeatherMap response
- `scripts/web-server.js` - dependency-free local static server
- `test/` - unit and end-to-end test fixtures
