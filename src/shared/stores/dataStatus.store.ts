import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface DataStatusState {
    /** `true` = la base de datos no respondió y se muestran datos de ejemplo. */
    isFallback: boolean;
}

interface Actions {
    setFallback: (value: boolean) => void;
}

export const useDataStatusStore = create<DataStatusState & Actions>()(
    devtools(
        (set) => ({
            isFallback: false,
            setFallback: (value) => set({ isFallback: value }, false, "setFallback"),
        }),
        { name: "data-status-store" }
    )
);
