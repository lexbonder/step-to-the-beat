import { createContext } from 'react';

export const UserContext = createContext({
    accessToken: '',
    isLoggedIn: false,
    user: {
        name: '',
        id: '',
    },
});
