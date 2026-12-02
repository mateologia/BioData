function loadAchievementsData() {
      const data = localStorage.getItem("pangenomax_achievements");
      return data ? JSON.parse(data) : {};
    }

    function saveAchievementsData(data) {
      localStorage.setItem("pangenomax_achievements", JSON.stringify(data));
      updateMenuAchievementsCount();
    }

    function unlockAchievement(id) {
      const store = loadAchievementsData();
      if (!store[id]) {
        const now = new Date();
        const dateStr = now.toLocaleDateString("pt-BR") + " às " + now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        store[id] = { unlocked: true, date: dateStr };
        saveAchievementsData(store);

        const def = ACHIEVEMENTS_DEF.find(a => a.id === id);
        if (def) {
          showAchievementToast(def);
        }

        const modeAchievements = [
          "historiador", "biologo", "tecnico", "transcriptoma_master",
          "proteomica_master", "sistemas_master", "metagenomica_master",
          "evolucao_master", "comparativa_master", "etica_master"
        ];

        if (modeAchievements.includes(id) && !store["pangenoma"]) {
          const allModesMastered = modeAchievements.every(mId => store[mId]);
          if (allModesMastered) {
            setTimeout(() => unlockAchievement("pangenoma"), 3600);
          }
        }
        }
      }

    function showAchievementToast(def) {
      const toast = document.getElementById("achievement-toast");
      document.getElementById("toast-icon").innerText = def.icon;
      document.getElementById("toast-title").innerText = def.title;
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
      }, 4000);
    }

    function updateMenuAchievementsCount() {
      const store = loadAchievementsData();
      const count = Object.keys(store).filter(k => store[k] && store[k].unlocked).length;
      const badge = document.getElementById("ach-count-badge");
      if (badge) {
        badge.innerText = `${count}/${ACHIEVEMENTS_DEF.length}`;
      }
    }

    function openAchievements() {
      const store = loadAchievementsData();
      const listContainer = document.getElementById("achievements-list");
      listContainer.innerHTML = "";
      let count = 0;

      ACHIEVEMENTS_DEF.forEach(def => {
        const itemData = store[def.id];
        const isUnlocked = itemData && itemData.unlocked;
        if (isUnlocked) count++;

        const card = document.createElement("div");
        card.className = `achievement-card ${isUnlocked ? 'unlocked' : ''}`;
        card.innerHTML = `
          <div class="ach-icon">${def.icon}</div>
          <div class="ach-info">
            <div class="ach-title">${def.title}</div>
            <div class="ach-desc">${def.desc}</div>
            <div class="ach-date">${isUnlocked ? `Desbloqueado em: ${itemData.date}` : '🔒 Bloqueado'}</div>
          </div>
        `;
        listContainer.appendChild(card);
      });

      document.getElementById("ach-progress-header").innerText = `${count} de ${ACHIEVEMENTS_DEF.length} Desbloqueadas`;
      showScreen("screen-achievements");
    }

    function exportAchievements() {
      const store = loadAchievementsData();
      const exportObj = {
        game: "Pangenoma",
        exportDate: new Date().toISOString(),
        achievements: store
      };
      const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pangenomax_conquistas_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    function clearAchievements() {
      if (confirm("Tem certeza que deseja deletar todo o histórico de conquistas salvas neste navegador?")) {
        localStorage.removeItem("pangenomax_achievements");
        openAchievements();
        updateMenuAchievementsCount();
      }
    }
