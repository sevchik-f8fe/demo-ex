export const useLocalStorage = () => {
    const saveData = (key, data) => {
        try {
            const serializedData = JSON.stringify(data);
            sessionStorage.setItem(key, serializedData);
            return true;
        } catch (error) {
            return false;
        }
    };

    const getData = (key) => {
        try {
            const serializedData = sessionStorage.getItem(key);

            if (!serializedData) {
                return null;
            }

            return JSON.parse(serializedData);
        } catch (error) {
            return null;
        }
    };

    return { saveData, getData };
};