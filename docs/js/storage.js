/* Cloud Quest local progress. Everything stays on this device. */
(function (global) {
  const KEY = "cloud-quest-progress-v1";

  const empty = function () {
    return {
      version: 1,
      classId: null,
      xp: 0,
      createdAt: null,
      updatedAt: null,
      progress: {},
      last: { realmId: null, encounterId: null },
      theme: "light",
      journal: [],
      realmBonus: {},
      onboarded: false,
      lessons: {},
    };
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return empty();
      const data = JSON.parse(raw);
      return Object.assign(empty(), data, {
        progress: data.progress || {},
        last: data.last || { realmId: null, encounterId: null },
        journal: data.journal || [],
        realmBonus: data.realmBonus || {},
        lessons: data.lessons || {},
      });
    } catch (err) {
      console.warn("Cloud Quest could not read saved progress.", err);
      return empty();
    }
  }

  function save(data) {
    data.updatedAt = new Date().toISOString();
    if (!data.createdAt) data.createdAt = data.updatedAt;
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      console.warn("Cloud Quest could not save progress.", err);
      return false;
    }
  }

  function reset() {
    const theme = load().theme;
    const data = empty();
    data.theme = theme;
    save(data);
    return data;
  }

  global.CloudQuestStorage = { KEY, load, save, reset, empty };
})(window);
