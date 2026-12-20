# MeshBank / Bankify — Offline-First Microbanking Prototype

**Fintech · Backend Engineering · Raspberry Pi · Offline Systems**

MeshBank explores a practical problem: how can communities access basic financial tools when reliable internet connectivity is unavailable? This hackathon prototype runs a local Python/Flask service on a computer or Raspberry Pi, allowing nearby devices to connect over a local network and use account, transfer, and merchant point-of-sale workflows.

The broader **Bankify** project combines the software with a field-oriented device/enclosure concept. The team also spoke with finance professionals in Africa to understand financial-access challenges and inform the product direction.

> **Important:** This is a demonstration prototype—not a regulated bank, production payment processor, or deployed financial service. Demo balances and transfers are simulated; do not enter real banking credentials or personal financial information.

## Recognition

- **3rd place:** KSU FinTech High School Hackathon
- **Top-five finish:** KSU FinTech College Hackathon

## Architecture at a glance

| Component | Implementation |
| --- | --- |
| Local server | Python / Flask REST API |
| Persistence | SQLite transaction and account data |
| Payments UX | Peer-to-peer wallet transfers, vendor payment requests, balances, transaction history |
| Local access | Devices connect to the host over Wi-Fi; Raspberry Pi is a target platform |
| Risk experiments | Rule-based anomaly scoring for transfer amount, frequency, and activity spikes |
| Insights | Transaction summaries, spending patterns, and simple balance projections |
| Assistant | Offline intent matching via regular-expression patterns |
| Frontend | HTML, CSS, and JavaScript |

### System design

```text
Mobile / laptop browser
        |
        | Local Wi-Fi (no internet required for core demo)
        v
Flask REST API
  |--- Authentication and wallet routes
  |--- Vendor POS flows
  |--- Fraud rules and financial insights
  |--- Demo sync endpoint
        |
        v
SQLite ledger / local state
```

The repository contains the [MeshBank application](meshbank/) and [Bankify product site](bankify/). A [browser demonstration](https://bankify.dev/demo/meshbank) is also referenced by the project; its availability may vary.

## Engineering considerations

The project emphasizes API-backed business flows and offline usability. Real financial deployment would additionally require a threat model, secure account recovery and credential storage, transactional guarantees and reconciliation, independent security testing, regulatory review, and careful treatment of intermittent connectivity. The current repository should be evaluated as a prototype, not a production-ready banking system.

---

## Development reference

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip

### Setup (macOS / Linux)

```bash
# 1. Install dependencies
cd /path/to/meshbank
pip install -r requirements.txt

# 2. Start the server
cd backend
python app.py
```

### Setup (Windows)

```bash
# 1. Install dependencies
cd \path\to\meshbank
pip install -r requirements.txt

# 2. Start the server
cd backend
python app.py
```

### Open the App
Navigate to **http://localhost:5000** in your browser.

---

## 🧪 Demo Accounts

| User | Phone | PIN | Balance | Role |
|------|-------|-----|---------|------|
| Alice Johnson | 5551001 | 1234 | $5,000 | User |
| Bob Smith | 5551002 | 5678 | $3,000 | User |
| Charlie's Coffee | 5551003 | 9999 | $10,000 | Vendor |

---

## 📁 Project Structure

```
meshbank/
├── backend/
│   ├── app.py                 # Flask entry point
│   ├── models/
│   │   └── database.py        # DB init, seed data
│   ├── routes/
│   │   ├── auth.py            # Register, login
│   │   ├── wallet.py          # Balance, transfer, history
│   │   ├── vendor.py          # POS mode
│   │   ├── sync.py            # Cloud sync
│   │   └── ai.py              # AI endpoints
│   └── services/
│       ├── fraud_detection.py # Anomaly detection
│       ├── insights.py        # Financial insights
│       ├── assistant.py       # Chat bot
│       └── predictor.py       # Balance forecast
├── frontend/
│   ├── index.html             # SPA shell
│   ├── styles/main.css        # Design system
│   └── js/
│       ├── app.js             # Core app logic
│       ├── qr.js              # QR code generator
│       └── assistant.js       # Chat module
├── database/
│   └── schema.sql             # SQLite schema
├── requirements.txt
├── PRESENTATION_GUIDE.md
└── README.md
```

---

## 🧠 AI Features

| Feature | How It Works |
|---------|-------------|
| **Fraud Detection** | Multi-rule scoring: rapid transfers, large amounts, activity spikes, balance percentage |
| **Financial Insights** | Spending patterns, frequent recipients, cash flow analysis |
| **Chat Assistant** | Intent-matching NLP with regex patterns — works fully offline |
| **Balance Prediction** | Linear regression on daily net spending |

---

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Create account |
| POST | `/api/login` | Authenticate |
| GET | `/api/balance/<id>` | Get balance |
| POST | `/api/transfer` | P2P transfer |
| GET | `/api/transactions/<id>` | Transaction history |
| POST | `/api/vendor/request` | Create payment request |
| POST | `/api/vendor/pay` | Pay vendor |
| POST | `/api/sync` | Sync to cloud |
| GET | `/api/ai/fraud/<id>` | Fraud report |
| GET | `/api/ai/insights/<id>` | Financial insights |
| POST | `/api/ai/assistant` | Chat assistant |
| GET | `/api/ai/predict/<id>` | Balance prediction |
| POST | `/api/demo/reset` | Reset demo data |

---

## License

See repository licensing and third-party asset terms before reuse.
