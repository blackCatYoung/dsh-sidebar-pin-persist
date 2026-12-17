window.__ModuleLoader__.load({
  id: 'dsh-sidebar-pin-persist',
  factory() {
    const STORAGE_KEY = 'dsh.sidebar-pin-persist.v1';

    function readStored() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw === null ? [] : JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter(id => typeof id === 'string') : [];
      } catch (_unavailable) { return []; }
    }

    function writeStored(ids) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ids)); }
      catch (error) { console.error('dsh-sidebar-pin-persist: persistence failed:', error); }
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        // No UI registration: the official sidebar keeps rendering everything.
        // We only mirror its in-memory pin list to localStorage and replay the
        // saved list through the sidebar's own setPinned action on load.
        ctx.slots.inject('sidebar', () => {
          let boundEntry;
          let unbind = () => {};

          const sync = () => {
            const entry = ctx.slots.entriesOfSlot('sidebar')[0];
            if (!entry || entry === boundEntry) return;
            unbind();
            boundEntry = entry;
            if (typeof entry.inject !== 'function') return;
            let face;
            try { face = entry.inject(); } catch (_shape) { boundEntry = undefined; return; }
            const pins = face && face.hooks && face.hooks.entryPins;
            // Guard: an unexpected sidebar occupant (e.g. a replacing sidebar
            // plugin) leaves the stock behavior untouched instead of breaking.
            if (!pins || typeof face.setPinned !== 'function'
              || typeof pins.getSnapshot !== 'function' || typeof pins.subscribe !== 'function') {
              boundEntry = undefined;
              return;
            }
            // Replay the saved unpinned ids through the official action, so the
            // nav rows, hover buttons, and More menu all stay consistent.
            for (const id of readStored()) face.setPinned(id, false);
            let last = JSON.stringify(pins.getSnapshot());
            const off = pins.subscribe(() => {
              const snapshot = pins.getSnapshot();
              const json = JSON.stringify(snapshot);
              if (json === last) return;
              last = json;
              writeStored(snapshot);
            });
            unbind = () => { off(); boundEntry = undefined; };
          };

          const offEntries = ctx.slots.subscribe('sidebar', sync);
          sync();
          return () => { offEntries(); unbind(); };
        });
      },
    };
  },
});
