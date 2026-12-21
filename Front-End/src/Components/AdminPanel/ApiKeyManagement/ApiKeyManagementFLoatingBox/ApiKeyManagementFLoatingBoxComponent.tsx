import React, { useContext, useEffect, useState } from 'react';
import FloatingBoxComponent from '../../../FloatingBox/FloatingBoxComponent';
import { SettingsContext } from '../../../../Contexts/SettingsCotext/SettingsContext';
import ApiKeyManagementKeyEntryComponent from './ApiKeyManagementKeyEntryComponent/ApiKeyManagementKeyEntryComponent';
import type { keyEntry } from '../../../../Types/Settings/types';
import ApiKeyManagementEditKeyComponent from './ApiKeyManagementEditKeyComponent/ApiKeyManagementEditKeyComponent';
import IconButton from '../../../Buttons/IconButton/IconButton';

// interface ApiKeyManagementFLoatingBoxComponentProps {
// }

const ApiKeyManagementFLoatingBoxComponent: React.FC = (
) => {
  const [selectedKey, setSelectedKey] = useState<keyEntry | null>(null)
  const [keys, setKeys] = useState<keyEntry[]>([])
  const settingsApi = useContext(SettingsContext)

  const handleSaveKey = async (keyEntry: keyEntry) => {
    const res = await settingsApi.saveKey(keyEntry)
    if (!res) return
    setSelectedKey(null)
    const newKeys = await settingsApi.getAllKeys()
    setKeys(newKeys)
  }

  const handleEditNewKey = () =>{
    const newKey: keyEntry = {id: null,expiryDate:null,key:null,name: "New Key",type: "vsCode"}
    setSelectedKey(newKey)
  }

  const handleDeleteKey = async (id: number) => {
    if(!id || !selectedKey.id) return
    const success = await settingsApi.deleteKey(id);
    if (!success) return;

    setKeys(prev => prev.filter(k => k.id !== id));
    if (selectedKey?.id === id) {
        setSelectedKey(null);
    }
};

  useEffect(() => {
    const fetchKeys = async () => {
      const newKeys = await settingsApi.getAllKeys()
      setKeys(newKeys)
    }

    fetchKeys()
  }, [settingsApi])

  return (
    <FloatingBoxComponent className='w-70 relative p-1' label={selectedKey == null ? "Api keys" : (selectedKey.id == null ? "Add api key" : "Edit api key")}>
      {selectedKey == null ? (
        <div className='overflow-y-auto'>
          {keys.map((key, index) => {
            return <ApiKeyManagementKeyEntryComponent key={index} keyEntry={key} selectKey={setSelectedKey} />
          })}
          <IconButton className='absolute bottom-2 right-2 aspect-square w-6!' icon='plus' onClick={()=>handleEditNewKey()}/>
        </div>
      ) : (
        <ApiKeyManagementEditKeyComponent keyEntry={selectedKey} onCancel={() => setSelectedKey(null)} onSave={handleSaveKey} onDelete={handleDeleteKey} />
      )}
    </FloatingBoxComponent>
  );
};

export default ApiKeyManagementFLoatingBoxComponent;    