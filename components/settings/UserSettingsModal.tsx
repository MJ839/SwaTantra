import React, { useContext, useRef, useEffect } from 'react';
import { AppContext } from '../../contexts/AppContext';
import { XIcon, PaletteIcon } from '../icons/Icon';

const themes = [
    { name: 'default', color: '#2a64f5', label: 'Default Blue' },
    { name: 'dark-gold', color: '#D4AF37', label: 'Dark Gold' },
    { name: 'dark-purple', color: '#8A2BE2', label: 'Dark Purple' },
    { name: 'dark-light', color: '#EAEAEA', label: 'Dark Light' },
    { name: 'dark-royal', color: '#4169E1', label: 'Dark Royal' },
];

export const UserSettingsModal: React.FC = () => {
    const { closeUserSettings, theme, setTheme } = useContext(AppContext);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                closeUserSettings();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [closeUserSettings]);
    
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div ref={modalRef} className="bg-secondary rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col border border-border-color">
                <header className="flex items-center justify-between p-4 border-b border-border-color flex-shrink-0">
                    <h2 className="text-xl font-bold">Settings</h2>
                    <button onClick={closeUserSettings} className="p-1 rounded-full hover:bg-border-color">
                        <XIcon className="w-5 h-5" />
                    </button>
                </header>

                <div className="flex flex-1 overflow-hidden">
                    <nav className="w-48 border-r border-border-color p-2 flex-shrink-0">
                        <button className="flex items-center w-full px-3 py-2 text-left text-sm font-medium rounded-md bg-accent/20 text-accent">
                            <PaletteIcon className="w-5 h-5 mr-3" /> Appearance
                        </button>
                    </nav>
                    <main className="flex-1 p-6 overflow-y-auto">
                        <h3 className="text-lg font-semibold text-text-primary">Theme</h3>
                        <p className="text-text-secondary mt-1 mb-4 text-sm">Customize the look and feel of your NexusSphere experience.</p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {themes.map(t => (
                                <div key={t.name}>
                                    <button
                                        onClick={() => setTheme(t.name)}
                                        className={`w-full h-24 rounded-lg border-2 transition-all duration-200 ${theme === t.name ? 'border-accent scale-105' : 'border-border-color hover:border-gray-600'}`}
                                        style={{ backgroundColor: t.color }}
                                        aria-label={`Select ${t.label} theme`}
                                    >
                                    </button>
                                    <p className="text-center text-sm mt-2 font-medium text-text-primary">{t.label}</p>
                                </div>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};
