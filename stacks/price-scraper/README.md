# Price Scraper

Web scraper for comparing prices across Russian marketplaces (Wildberries, Ozon, Yandex Market).

Source code lives in `/root/ap2607` and is copied during deploy by `before.deploy.ts`.

## Setup

1. Ensure source code is at `/root/ap2607` with `Dockerfile`, `package.json`, `src/`, `config.json`.

2. Copy config.json to server:
```bash
scp -P 52479 /root/ap2607/config.json urnix@165.173.1.38:~/ssd-2tb/apps/.volumes/price-scraper/config.json
```

3. Deploy:
```bash
deno task deploy sing price-scraper
```

The config.json contains cookies for marketplace APIs. Keep it secure and never commit it.
