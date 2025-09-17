'use client'
import { createContext, useContext, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import SpinnerOverlay from '@/components/Spinner/SpinnerOverlay'; // 👈 importa tu componente

const SpinnerContext = createContext({
    isLoading: false,
    showSpinner: () => {},
    hideSpinner: () => {},
});

export const SpinnerProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const showSpinner = () => setIsLoading(true);
    const hideSpinner = () => setIsLoading(false);

    return (
        <SpinnerContext.Provider value={{ isLoading, showSpinner, hideSpinner }}>
            {children}
            {isClient && isLoading && createPortal(
                <SpinnerOverlay />,
                document.body
            )}
        </SpinnerContext.Provider>
    );
};

export const useSpinner = () => useContext(SpinnerContext);
