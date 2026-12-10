import axios from "axios";
import { DATA_SOURCE_HEADER } from "@/shared/constants/dataSource";
import { useDataStatusStore } from "@/shared/stores/dataStatus.store";

const navyApi = axios.create({
    baseURL: '/api',
});

// Las rutas que leen de la base indican si sirven datos reales o de ejemplo.
navyApi.interceptors.response.use((response) => {
    const source = response.headers[DATA_SOURCE_HEADER];
    if (source === 'fallback' || source === 'live') {
        useDataStatusStore.getState().setFallback(source === 'fallback');
    }
    return response;
});

export { navyApi }
