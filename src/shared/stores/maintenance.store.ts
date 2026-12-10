import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface MaintenanceState {
    /** El visitante ya cerró el aviso en esta carga de la página. */
    dismissed: boolean;
}

interface Actions {
    dismiss: () => void;
}

// En memoria a propósito: sobrevive a la navegación entre páginas (el store vive
// en el cliente) pero se reinicia al recargar, así que el aviso sale una vez por carga.
export const useMaintenanceStore = create<MaintenanceState & Actions>()(
    devtools(
        (set) => ({
            dismissed: false,
            dismiss: () => set({ dismissed: true }, false, "dismiss"),
        }),
        { name: "maintenance-store" }
    )
);
