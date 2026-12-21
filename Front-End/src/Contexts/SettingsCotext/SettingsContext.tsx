import { createContext, useContext } from "react";
import type { keyEntry } from "../../Types/Settings/types";
import { ApiContext } from "../ApiContext/ApiContext";

interface SettingsContextType {
    getKeyWithId: (id: number) => Promise<keyEntry | null>
    getAllKeys: () => Promise<keyEntry[]>
    saveKey: (keyEntry: keyEntry) => Promise<boolean>
    deleteKey: (id:number) => Promise<boolean>
}

const defaultState: SettingsContextType = {
    getKeyWithId: async () => null,
    getAllKeys: async () => [],
    saveKey: async () => false,
    deleteKey: async () => false
}

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
    console.log("context initialized")

    const { apiFetch } = useContext(ApiContext)

    async function getKeyWithId(id: number) {
        try {
            const key = await apiFetch(`/keys/${id}`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                credentials: "include",
            })

            return key as unknown as keyEntry
        } catch (error) {
            console.log("error getting key: ", error)
            return null
        }
    }

    async function getAllKeys() {
        try {
            const res = await apiFetch(`/keys`, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
                credentials: "include",
            })
            const keys = Array.isArray(res) ? res : [res]
            console.log("Keys", res)
            return keys as unknown as keyEntry[]
        } catch (error) {
            console.log("error getting keys: ", error)
            return []
        }
    }

    async function saveKey(keyEntry: keyEntry) {
        try {
            await apiFetch(`/keys`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: "include",
                body: JSON.stringify(keyEntry)
            })
            return true

        } catch (error) {
            console.log("error while saving key: ", error)
            return false
        }

    }

    async function deleteKey(id: number): Promise<boolean> {
        try {
            await apiFetch(`/keys/${id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                credentials: "include",
            }, false);

            return true;
        } catch (error) {
            console.log("error while deleting key: ", error);
            return false;
        }
    }

    return (
        <SettingsContext.Provider value={{ getKeyWithId, getAllKeys, saveKey,deleteKey }}>
            {children}
        </SettingsContext.Provider>
    )
}

export const SettingsContext = createContext<SettingsContextType>(defaultState)

