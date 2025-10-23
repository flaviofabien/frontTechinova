import { createContext, useState, ReactNode, useContext } from 'react';

interface UserData {
  tokken: string;
  user: any;
}

interface DataContextProps {
  user?: UserData;
  setUser: (userData: UserData | undefined) => void;
}

export const DataContext = createContext<DataContextProps>(
  {
    user: undefined,
    setUser: () => {},
  }
);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<UserData | undefined>(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : undefined;
    } catch (error) {
      console.error("Failed to parse user data from localStorage", error);
      return undefined;
    }
  });

  const setUser = (newUserData: UserData | undefined) => {
    setUserState(newUserData);
    if (newUserData) {
      localStorage.setItem('user', JSON.stringify(newUserData));
    } else {
      localStorage.removeItem('user')
    }
  };

  return (
    <DataContext.Provider value={{ user, setUser }}>
      {children}
    </DataContext.Provider>
  );
};

export const useContextUser = () => useContext(DataContext);