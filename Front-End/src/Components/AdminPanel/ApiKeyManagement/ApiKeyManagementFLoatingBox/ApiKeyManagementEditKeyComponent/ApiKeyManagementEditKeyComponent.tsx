import React, { useState } from 'react';
import SmallTextInputComponent from '../../../../Inputs/TextInputs/SmallTextInputComponent/SmallTextInputComponent';
import type { keyEntry } from '../../../../../Types/Settings/types';
import SecondaryButton from '../../../../Buttons/SecondaryButton/SecondaryButton';
import SecondaryButtonDelete from '../../../../Buttons/SecondaryButton/SecondaryDeleteButton';
import IconButton from '../../../../Buttons/IconButton/IconButton';

function generateApiKey(): string {
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `vsc_${hex}`;
}

interface ApiKeyManagementEditKeyComponentProps {
    className?: string;
    keyEntry: keyEntry | null; // null = tryb dodawania nowego klucza
    onSave: (entry: keyEntry) => Promise<void>;
    onCancel: () => void;
    onDelete: (id: number) => void;
}

const ApiKeyManagementEditKeyComponent: React.FC<ApiKeyManagementEditKeyComponentProps> = ({
    className = '',
    keyEntry,
    onSave,
    onCancel,
    onDelete,
}) => {
    const isNew = !keyEntry || keyEntry.id == null;

    // Inicjalizujemy stan TYLKO RAZ przy zamontowaniu formularza
    const [name, setName] = useState<string>(keyEntry?.name ?? '');
    const [key] = useState<string>(() => (isNew ? generateApiKey() : ''));
    const [expiryDate] = useState<Date>(() => {
        if (keyEntry?.expiryDate) return new Date(keyEntry.expiryDate);
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return date;
    });

    async function copyToClipboard(text: string): Promise<boolean> {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (err) {
            console.error("Nie udało się skopiować do schowka:", err);
            return false;
        }
    }

    const now = new Date()
    const daysLeft = Math.max(0, Math.ceil((expiryDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault(); // Blokuje przeładowanie strony przez formularz HTML

        await onSave({
            id: keyEntry?.id ?? null,
            name: name,
            key,
            type: 'vsCode',
            expiryDate
        });
    }

    return (
        <form className={`text-white w-full ${className}`} onSubmit={handleSubmit}>
            <SmallTextInputComponent label='Name:' value={name} setValue={setName} />

            <div className='flex flex-row gap-2'>
                <span>Type:</span>
                <span>VsCode extension</span>
            </div>

            {isNew && (
                <div className='flex flex-row gap-2 overflow-hidden items-center'>
                    <span>Key:</span>
                    <span className='max-w-fit overflow-hidden'>{key}</span>
                    <IconButton icon='copy' onClick={() => copyToClipboard(key)}/>
                </div>
            )}

            <div className='flex flex-row gap-2'>
                <span>Valid for:</span>
                <span>{daysLeft} days</span>
            </div>

            <div className='flex flex-row gap-2 mt-4 w-full justify-center'>
                <SecondaryButton type='submit'>Save</SecondaryButton>
                <SecondaryButton type='button' onClick={onCancel}>Cancel</SecondaryButton>
                {!isNew && keyEntry?.id != null && (
                    <SecondaryButtonDelete type='button' onClick={() => onDelete(keyEntry.id!)}>
                        Delete
                    </SecondaryButtonDelete>
                )}
            </div>
        </form>
    );
};

export default ApiKeyManagementEditKeyComponent;