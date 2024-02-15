import React, { 
    createContext, 
    useContext, 
    ReactNode, 
    useState, 
    Dispatch, 
    SetStateAction 
} from 'react';

interface UploadContextProps {
  uploading: boolean;
  setUploading: Dispatch<SetStateAction<boolean>>;
}

const UploadContext = createContext<UploadContextProps | undefined>(undefined);

interface UploadProviderProps {
  children: ReactNode;
}

export const useUploadContext = (): UploadContextProps => {
  const context = useContext(UploadContext);
  if (!context) {
    throw new Error('useUploadContext must be used within a UploadProvider');
  }
  return context;
};

export const UploadProvider: React.FC<UploadProviderProps> = ({ children }) => {
    const [uploading, setUploading] = useState<boolean>(false);
  
    const value: UploadContextProps = {
      uploading,
      setUploading,
    };
  
    return (
      <UploadContext.Provider value={value}>
        {children}
      </UploadContext.Provider>
    );
};
