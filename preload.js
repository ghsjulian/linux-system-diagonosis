const { contextBridge } = require("electron");
const si = require("systeminformation");
const os = require("os");

contextBridge.exposeInMainWorld("sysInfo", {
  getSystemMetrics: async () => {
    // Fetch system metrics concurrently
    const [battery, mem, fsSize, diskLayout, cpu, osInfo] = await Promise.all([
      si.battery(),
      si.mem(),
      si.fsSize(),
      si.diskLayout(),
      si.cpu(),
      si.osInfo(),
    ]);

    // 1. RAM calculations (converted from Bytes to GB)
    const bytesToGB = (bytes) => (bytes / 1024 ** 3).toFixed(2);
    const totalRam = bytesToGB(mem.total);
    const usedRam = bytesToGB(mem.active || mem.total - mem.available);
    const freeRam = bytesToGB(mem.available || mem.free);
    const ramUsedPercent = (
      ((mem.active || mem.total - mem.available) / mem.total) *
      100
    ).toFixed(1);

    // 2. Storage / SSD calculations (aggregating root filesystem and disk sizes in GB)
    const rootFs = fsSize.find((f) => f.mount === "/") || fsSize[0] || {};
    const totalSsd = rootFs.size ? bytesToGB(rootFs.size) : "0";
    const usedSsd = rootFs.used ? bytesToGB(rootFs.used) : "0";
    const freeSsd = rootFs.available ? bytesToGB(rootFs.available) : "0";
    const ssdUsedPercent = rootFs.use ? rootFs.use.toFixed(1) : "0";
    const diskType = diskLayout[0] ? diskLayout[0].type || "SSD/Disk" : "Disk";

    // 3. Battery Formatting
    const hasBat = battery.hasBattery;
    const remainingMins = battery.timeRemaining;
    let formattedRemaining = "N/A";
    if (remainingMins && remainingMins > 0) {
      const hrs = Math.floor(remainingMins / 60);
      const mins = remainingMins % 60;
      formattedRemaining = `${hrs}h ${mins}m`;
    }

    return {
      // System & OS Info
      os: {
        distro: osInfo.distro,
        release: osInfo.release,
        version: osInfo.version || osInfo.build || "N/A",
        kernel: osInfo.kernel,
        arch: osInfo.arch,
        hostname: os.hostname(),
        username: os.userInfo() ? os.userInfo().username : "User",
        uptimeHours: (os.uptime() / 3600).toFixed(1) + " hrs",
      },

      // CPU Info
      cpu: {
        brand: `${cpu.manufacturer} ${cpu.brand}`,
        cores: cpu.cores,
        physicalCores: cpu.physicalCores,
        speed: `${cpu.speed} GHz`,
      },

      // RAM Info (GB)
      ram: {
        total: totalRam + " GB",
        used: usedRam + " GB",
        free: freeRam + " GB",
        percent: ramUsedPercent,
      },

      // SSD / Storage Info (GB)
      ssd: {
        total: totalSsd + " GB",
        used: usedSsd + " GB",
        free: freeSsd + " GB",
        percent: ssdUsedPercent,
        type: diskType,
      },

      // Battery Info
      battery: {
        hasBattery: hasBat,
        percent: hasBat ? battery.percent + "%" : "N/A",
        rawPercent: hasBat ? battery.percent : 100,
        isCharging: battery.isCharging,
        capacity: battery.designCapacity
          ? `${battery.designCapacity} mWh`
          : battery.maxCapacity
            ? `${battery.maxCapacity} Wh`
            : "N/A",
        currentCharge: battery.currentCapacity
          ? `${battery.currentCapacity} Wh/mWh`
          : "N/A",
        timeRemaining: formattedRemaining,
        health: battery.efficiency
          ? `${battery.efficiency.toFixed(0)}%`
          : battery.maxCapacity && battery.designCapacity
            ? `${((battery.maxCapacity / battery.designCapacity) * 100).toFixed(0)}%`
            : "Good",
      },
    };
  },
});
