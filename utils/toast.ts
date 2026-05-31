import Toast from 'react-native-toast-message';

export const showSuccess = (message: string, title?: string) => {
    Toast.show({
        type: 'success',
        text1: title || 'Berhasil',
        text2: message,
        position: 'bottom',
        visibilityTime: 3000,
        bottomOffset: 80,
    });
};

export const showError = (message: string, title?: string) => {
    Toast.show({
        type: 'error',
        text1: title || 'Gagal',
        text2: message,
        position: 'bottom',
        visibilityTime: 3000,
        bottomOffset: 80,
    });
};

export const showInfo = (message: string, title?: string) => {
    Toast.show({
        type: 'info',
        text1: title || 'Info',
        text2: message,
        position: 'bottom',
        visibilityTime: 3000,
        bottomOffset: 80,
    });
};