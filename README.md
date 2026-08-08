<div align="center">

## ⚡ System Intelligence & Diagnostics

**A sleek, real-time hardware monitoring desktop app built with Electron and Node.js.**

[![Electron](https://img.shields.io/badge/Electron-v30.0.0-47848F?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Platform](https://img.shields.io/badge/Platform-Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)](https://kernel.org)
[![License](https://img.shields.io/badge/License-MIT-blue.style=for-the-badge)](LICENSE)

---

[Features](#-features) • [Installation](#-installation--setup) • [Build & Package](#-building--packaging) • [Tech Stack](#-tech-stack) • [License](#-license)

</div>

<img src="./screenshoot.png" width="100%" height="auto" alt="Demo & Screenshoot"/><br/>

---

## 📖 Overview

**System Intelligence** is an lightweight cross-platform system monitor desktop application. Built with high-contrast, terminal-inspired aesthetics, it queries system hardware metrics directly from OS APIs and presents live data through an intuitive UI.

---

## 🔥 Key Features

| Category                   | Monitored Metrics                                                            |
| :------------------------- | :--------------------------------------------------------------------------- |
| 🔋 **Battery Diagnostics** | State, Percentage, Design Capacity, Charge Level, Time Remaining, and Health |
| 🧠 **Memory (RAM)**        | Total GB, Used GB, Free GB, and Real-Time Usage Percentage                   |
| 💽 **Storage (SSD/HDD)**   | Storage Drive Capacity, Space Usage, Free Space in GB, and Disk Types        |
| ⚙️ **CPU & Performance**   | Processor Architecture, Core Count (Physical/Threads), and Base Frequencies  |
| 🖥️ **System Details**      | OS Distro, Release Version, Kernel, Architecture, Hostname, and Active User  |

---

## 🛠️ Tech Stack

- **Framework:** [Electron](https://www.electronjs.org/)
- **Packaging Engine:** [Electron Forge](https://www.electronforge.io/)
- **Hardware API:** [systeminformation](https://systeminformation.io/)
- **Frontend:** HTML5, Modern CSS Grid Variables, Native Asynchronous JavaScript

---

## 🚀 Installation & Setup

### Prerequisites

Ensure you have the following tools installed on your Linux machine:

- [Node.js](https://nodejs.org/) (v18.0.0 or higher)
- `npm` package manager

### 1. Clone the Repository

```bash
# linux-system-monitor
git clone [https://github.com/ghsjulian/linux-system-diagonosis.git](https://github.com/ghsjulian/linux-system-diagonosis.git)
cd linux-system-diagonosis
# Install Dependencies
npm install
# Launch Development App
npm start
# Building & Packaging for Linux (.deb & binaries)
npm run make
# To Execute Binary File Directly
./out/make/deb/x64/*.deb
# Install The Build App In System
sudo dpkg -i out/make/deb/x64/*.deb
```

## ⚙️ Configuration Notes

Ensure your package.json contains the explicit executableName setting under packagerConfig to prevent path name mismatch errors during Forge build phase:

```JSON
"config": {
  "forge": {
    "packagerConfig": {
      "executableName": "linux-system-monitor"
    }
  }
}
```

---

## 📄 License

**Distributed under the MIT License. See LICENSE for details.**

---

<div align="left">

**🙏 Radhe Radhe 🙏**

<sub>Designed & Developed with ❤️ by <a href="https://github.com/ghsjulian">Ghs Julian</a></sub>

</div>
