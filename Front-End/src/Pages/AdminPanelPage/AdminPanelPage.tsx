import React from 'react';
import FloatingBoxComponent from '../../Components/FloatingBox/FloatingBoxComponent';
import ModelEntryComponent from '../../Components/AdminPanel/ModelManagement/ModelEntryComponent/ModelEntryComponent';
import IconButton from '../../Components/Buttons/IconButton/IconButton';
import LoadedModelEntryComponent from '../../Components/AdminPanel/LoadedModelEntryComponent/LoadedModelEntryComponent';
import RamGauge from '../../Components/RamGaugeComponent/RamGaugeComponent';
import ApiKeyManagementFLoatingBoxComponent from '../../Components/AdminPanel/ApiKeyManagement/ApiKeyManagementFLoatingBox/ApiKeyManagementFLoatingBoxComponent';

interface AdminPanelPageProps {
}

const AdminPanelPage: React.FC<AdminPanelPageProps> = ({
}) => {
  return (
    <div className='w-full h-full flex flex-col justify-center items-center gap-5'>
      <div className='flex flex-row gap-3'>
          <RamGauge label='CPU' percentage={25}/>
          <RamGauge label='RAM' percentage={55}/>
          <RamGauge label='GPU' percentage={75}/>
          <RamGauge label='GPU MEM' percentage={95}/>
      </div>
      <div className='flex flex-row w-fit h-fit gap-3  max-h-1/2'>
        <FloatingBoxComponent label='Models' className='gap-1.5 min-h-80'>
          <ModelEntryComponent name='ChatGPT Astra' size={60000} />
          <ModelEntryComponent name='ChatGPT Astra' size={60000} />
          <ModelEntryComponent name='ChatGPT Astra' size={60000} />
          <ModelEntryComponent name='ChatGPT Astra' size={60000} />
          <IconButton className='absolute bottom-2 right-2 aspect-square w-6!' icon='plus' />
        </FloatingBoxComponent>
        <FloatingBoxComponent label='Loaded Models' className='gap-1.5 min-h-80'>
          <LoadedModelEntryComponent name='ChatGPT Astra' size={60000} />
          <LoadedModelEntryComponent name='ChatGPT Astra' size={60000} />
          <LoadedModelEntryComponent name='ChatGPT Astra' size={60000} />
          <LoadedModelEntryComponent name='ChatGPT Astra' size={60000} />
          <div className='absolute left-1 bottom-2 text-text-secondary flex flex-col'>
            <text>GPU: 16/24GB</text>
            <text>DISK: 400/512GB</text>
          </div>
        </FloatingBoxComponent>
        <ApiKeyManagementFLoatingBoxComponent/>
      </div>
    </div>
  );
};

export default AdminPanelPage;