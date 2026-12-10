import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

interface MaintenanceState {
    /** El visitante ya cerró el aviso de mantenimiento en esta sesión. */
    dismissed: boolean;
}

interface Actions {
    dismiss: () => void;
}

// sessionStorage: el aviso vuelve a salir en una pestaña o sesión nueva.
export const useMaintenanceStore = create<MaintenanceState & Actions>()(
    persist(
        devtools(
            (set) => ({
                dismissed: false,
                dismiss: () => set({ dismissed: true }, false, "dismiss"),
            }),
            { name: "maintenance-store" }
        ),
        {
            name: "maintenance-notice",
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);
