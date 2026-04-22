import { PetContext } from '@/contexts/pet-context-provider';
import { SearchContext } from '@/contexts/search-context-provider';
import { useContext } from 'react';

export default function usePetContext() {
    const context = useContext(PetContext);
    if (!context)
        throw new Error(
            'usePetContext must be used within a petContextProvider'
        );
    return context;
}

export function useSearchContext() {
    const context = useContext(SearchContext);
    if (!context)
        throw new Error(
            'useSearch must be used within a searchContextProvider'
        );
    return context;
}
