# 🕯️ CandleFlow

> A real-time cryptocurrency OHLC streaming engine built with **Apache Kafka**, **TimescaleDB**, **Redis**, **Node.js**, **WebSockets**, and **Hono**.

CandleFlow is an event-driven microservices application that ingests live cryptocurrency trades from Binance, generates 1-minute OHLC candles, stores them efficiently in TimescaleDB, caches historical queries using Redis, and provides both real-time streaming and historical candle retrieval through dedicated services.

---

## 🏗️ Architecture

```mermaid
flowchart LR

    Binance["📈 Binance WebSocket"]

    subgraph Event Streaming
        K1["Kafka<br/>Raw Trades"]
        Processor["OHLC Processor"]
        DB[("TimescaleDB")]
        Redis[("Redis Cache")]
        K2["Kafka<br/>1m Candle Updates"]
    end

    subgraph Backend Services
        WS["WebSocket Service"]
        REST["REST API"]
    end

    CLI["🖥️ CandleFlow CLI"]

    Binance --> K1
    K1 --> Processor

    Processor --> DB
    Processor --> Redis
    Processor --> K2

    K2 --> WS

    CLI -->|"Historical Data<br/>Latest Candle"| REST

    REST --> Redis
    REST --> DB

    WS -->|"Live 1m Stream"| CLI
```

---

## ✨ Features

* 📈 Real-time Binance trade ingestion
* ⚡ Apache Kafka event streaming
* 🕯️ Automatic 1-minute OHLC candle generation
* ⏱️ TimescaleDB hypertables
* 📊 Continuous Aggregates (5m, 15m, 1h)
* 🚀 Redis caching
* 🔌 WebSocket live streaming
* 🌐 REST API for historical data
* 💻 Interactive CLI

---

## 🔧 Environment Variables

Each backend service reads its configuration from a local `.env` file via `dotenv`. Example files are committed as `.env.example`; copy and edit them before starting a service:

```bash
cp ingestion-service/.env.example ingestion-service/.env
cp ohlc-producer/.env.example ohlc-producer/.env
cp rest-service/.env.example rest-service/.env
cp ws-service/.env.example ws-service/.env
```

| Service | Example file | Variables |
| --- | --- | --- |
| Ingestion | `ingestion-service/.env.example` | `NODE_ENV`, `KAFKA_BROKER_DEV`, `KAFKA_BROKER_PROD` |
| OHLC producer | `ohlc-producer/.env.example` | Kafka, TimescaleDB (`user`, `password`, `database`), Redis |
| REST API | `rest-service/.env.example` | TimescaleDB (`user`, `password`, `database`), Redis |
| WebSocket | `ws-service/.env.example` | `NODE_ENV`, `KAFKA_BROKER_DEV`, `KAFKA_BROKER_PROD` |

TimescaleDB host/port are fixed to `localhost:5432` in code; Redis uses `REDIS_HOST`, `REDIS_PORT`, and `REDIS_PASSWORD`.

---

## 📖 Documentation

For the complete system architecture, communication flow, scalability considerations, caching strategy, and design decisions, please refer to **[ARCHITECTURE.md](./ARCHITECTURE.md)**.
