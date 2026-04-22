'use client';

import { createContext, useState } from 'react';

interface Props {
    children: React.ReactNode;
}

interface SearchContext {
    searchQuery: string;
    handleChangeSearchQuery: (newValue: string) => void;
}

export const SearchContext = createContext<SearchContext | null>(null);

export default function SearchContextProvider({ children }: Props) {
    // state
    const [searchQuery, setSearchQuery] = useState('');

    // derived state

    // event handlers / actions
    const handleChangeSearchQuery = (newValue: string) => {
        setSearchQuery(newValue);
    };

    return (
        <SearchContext.Provider
            value={{
                searchQuery,
                handleChangeSearchQuery,
            }}
        >
            {children}
        </SearchContext.Provider>
    );
}
