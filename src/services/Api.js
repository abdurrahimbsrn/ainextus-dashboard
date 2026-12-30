const BASE_URL = "http://localhost:8300";


export const turnOffSystem = async () => {
    try {
        const response = await fetch(`${BASE_URL}/system/shutDown`, { method: "POST" });

        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        const result = await response.text();
        return { success: true, result };
    } catch (error) {
        console.error("turnOffSystem hatası:", error.message);
        return { success: false, message: error.message };
    }
};

export const scanSystem = async () => {
    try {
        const response = await fetch(`${BASE_URL}/system/scan`, { method: "POST" });

        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        // Sunucu cevabı "true" gibi düz bir metin ise, JSON parse etmeyin
        const result = await response.text();
        return { success: true, result };
    } catch (error) {
        console.error("scanSystem hatası:", error.message);
        return { success: false, message: error.message };
    }
};

export const fetchModels = async () => {
    try {
        const response = await fetch(`${BASE_URL}/api/models`);
        if (!response.ok) {
            throw new Error(`Sunucu hatası: ${response.status}`);
        }
        const data = await response.json();
        console.log("Model verisi alındı:", data);
        return data;
    } catch (error) {
        console.error("Model verisi alınamadı:", error);
        return [];
    }
};


export const startContainer = async (modelId) => {
    try {
        const response = await fetch(`${BASE_URL}/api/start-model`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: modelId })
        });

        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        const container = await response.json();

        if (container) {
            return { success: true, container };
        } else {
            return { success: false, message: "Sunucu boş cevap döndü (container = null)" };
        }
    } catch (error) {
        console.error("startContainer hatası:", error.message);
        return { success: false, message: error.message };
    }
};

export const stopContainer = async (modelId) => {
    try {
        const response = await fetch(`${BASE_URL}/api/stop-model`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: modelId })
        });

        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("startContainer hatası:", error.message);
        return { success: false, message: error.message };
    }
};
export const downloadContainer = async (modelId) => {
    try {
        const response = await fetch(`${BASE_URL}/api/download-model`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: modelId })
        });

        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("downloadContainer hatası:", error.message);
        return { success: false, message: error.message };
    }
};

export const deleteContainer = async (modelId) => {
    try {
        const response = await fetch(`${BASE_URL}/api/delete-model`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id: modelId })
        });

        if (!response.ok) throw new Error(`Sunucu hatası: ${response.status}`);

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("deleteModel hatası:", error.message);
        return { success: false, message: error.message };
    }
};

export const fetchSystemStats = async () => {

    try {
        const response = await fetch(`${BASE_URL}/system/getStatus`);
        if (!response.ok) {
            throw new Error(`Sunucu hatası: ${response.status}`);
        }
        const data = await response.json();
        console.log("Sistem durumu alındı:", data);
        return data;
    } catch (error) {
        console.error("Sistem durumu alınamadı:", error);
        return [];
    }
};


