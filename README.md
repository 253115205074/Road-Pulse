🚦 RoadPulse

Explainable Traffic Problem Detection & Response System

«RoadPulse doesn't just show traffic levels — it explains why traffic is happening and what to do about it.»

---

🎯 Problem Statement

Traffic dashboards often tell users how much traffic exists, but may not clearly explain:

- ❓ Why the traffic is happening
- 🚧 What caused the congestion
- 🔴 How severe the situation is
- 💡 What action the driver should take

This can make traffic information less useful for quick decision-making.

---

💡 Our Solution

RoadPulse provides an explainable traffic monitoring interface where users can report incidents such as:

- 🚨 Accidents
- 🚧 Road blockages
- 🚦 Signal delays
- 🟢 Clear roads

The system processes the report using predefined rules and immediately updates:

Traffic Severity
      ↓
    Reason
      ↓
  Confidence
      ↓
Recommended Action
      ↓
   Map Status

---

✨ Key Features

🚨 Traffic Problem Reporting

Users can select a junction and report the current traffic problem.

Supported Reports

Report Type| Description
🚨 Accident| Accident reported at the junction
🚧 Road Blocked| Road blockage affecting traffic
🚦 Signal Delay| Traffic signal causing delay
🟢 Clear| Road currently clear

---

🧠 Explainable Rules Engine

RoadPulse uses a simple and transparent rules-based system.

Report| Traffic Level| Confidence
🚨 Accident| 🔴 Heavy| 91%
🚧 Road Blocked| 🔴 Heavy| 88%
🚦 Signal Delay| 🟡 Moderate| 75%
🟢 Clear| 🟢 Normal| 95%

Unlike a black-box prediction system, the reason behind each traffic status is clearly displayed to the user.

---

🔍 Why Is Traffic Heavy?

The dashboard explains the cause of congestion instead of displaying only the traffic level.

Example

🔴 Heavy Traffic

Why:
Accident reported

Confidence:
91%

Recommended:
➡️ Divert through Route B

This makes the system more understandable and actionable.

---

💡 Recommended Actions

Based on the reported problem, RoadPulse provides a suggested action.

Problem| Recommended Action
🚨 Accident| ➡️ Divert through Route B
🚧 Road Blocked| ➡️ Use alternate route via ring road
🚦 Signal Delay| ⏱️ Minor delay expected, adjust timing
🟢 Clear| ✅ Proceed normally

---

📊 City Traffic Overview

The dashboard provides a quick summary of junction conditions.

Example

🔴 Heavy       2
🟡 Moderate    1
🟢 Normal      2

It also provides an overall traffic condition message based on the current junction states.

---

🕒 Recent Reports

RoadPulse maintains a recent report history showing:

- Problem type
- Junction
- Time of report

Example

🚨 Accident
📍 Guindy Junction
2 sec ago

🚦 Signal Delay
📍 T Nagar Junction
8 sec ago

---

🗺️ Live Traffic Map

RoadPulse uses Leaflet.js and OpenStreetMap to display junction locations.

Junction markers change according to traffic severity:

Marker| Status
🔴 Red| Heavy Traffic
🟡 Amber| Moderate Traffic
🟢 Green| Normal Traffic

Clicking a junction marker displays its current traffic information.

---

⏱️ Automatic Report Decay

Reports are not treated as permanent.

Each incident has a predefined decay period. After the decay window expires, the junction automatically returns to:

🟢 Normal Traffic

This simulates how temporary traffic incidents can clear over time.

---

🎨 Responsive Dashboard

The interface is designed to work across:

- 💻 Desktop
- 📱 Mobile
- 📟 Tablet

The dashboard automatically adjusts its layout based on screen size.

---

📍 Supported Junctions

The current prototype includes five Chennai junctions:

1. 📍 Anna Nagar Junction
2. 📍 T Nagar Junction
3. 📍 Guindy Junction
4. 📍 Velachery Junction
5. 📍 Adyar Junction

---

⚙️ How It Works

              User Reports Incident
                       ↓
                Select Junction
                       ↓
              Select Problem Type
                       ↓
                 Submit Report
                       ↓
             Explainable Rules Engine
                       ↓
          ┌────────────┼────────────┐
          ↓            ↓            ↓
      Severity       Reason     Confidence
          │            │            │
          └────────────┼────────────┘
                       ↓
              Recommended Action
                       ↓
              Dashboard + Live Map
                       ↓
                Automatic Decay
                       ↓
                 Normal Traffic

---

🛠️ Technologies Used

Frontend

- HTML5
- CSS3
- JavaScript

Mapping

- Leaflet.js
- OpenStreetMap

UI / Design

- Responsive CSS Grid
- CSS Animations
- Glassmorphism-inspired panels
- Barlow Condensed
- JetBrains Mono

Development

- CodePen
- GitHub

---

📂 Project Structure

RoadPulse/
│
├── index.html
├── style.css
├── script.js
└── README.md

---

🚀 Future Enhancements

RoadPulse can be extended into a real-world traffic intelligence platform.

🤖 AI-Based Detection

Integrate Machine Learning or Computer Vision to automatically detect:

- 🚨 Accidents
- 🚗 Vehicle congestion
- 🚧 Road blockages
- 📈 Abnormal traffic patterns

---

📡 Real-Time Traffic Data

Integrate real-time traffic APIs and IoT sensors to replace simulated reports with live traffic data.

Traffic Sensors
      ↓
Real-Time Data
      ↓
RoadPulse
      ↓
Traffic Analysis
      ↓
User Alerts

---

🧭 Smart Route Recommendation

Provide actual alternate routes based on:

- Current congestion
- Distance
- Estimated travel time
- Road closures

---

📱 Mobile Application

Develop Android/iOS applications for:

- 🔔 Driver alerts
- 🚨 Incident reporting
- 📲 Push notifications
- 📍 Location-based warnings

---

👥 Community Reporting

Allow multiple users to report incidents and use aggregated reports to improve traffic confidence and reliability.

---

☁️ Backend Integration

A future version could use a complete backend architecture:

Frontend
   ↓
REST API
   ↓
Backend
   ↓
Database
   ↓
Real-Time Traffic Data
   ↓
Analytics / AI
   ↓
RoadPulse Dashboard

---

🎯 Project Goal

RoadPulse aims to make traffic information explainable, actionable, and easy to understand.

Instead of simply saying:

🔴 Heavy Traffic

RoadPulse tells the user:

🔴 Heavy Traffic

Why?
🚨 Accident reported

Confidence:
91%

What should I do?
➡️ Divert through Route B

This helps users understand the situation and make faster, better-informed decisions.

---

🔮 Vision

«Detect traffic problems → Explain their causes → Predict their impact → Recommend better actions.»

RoadPulse aims to evolve from a frontend prototype into an intelligent urban mobility and traffic decision-support platform.

---

🚦 RoadPulse

See the traffic. Understand the problem. Take the right action.
