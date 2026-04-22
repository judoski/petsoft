'use client';

import { useFormStatus } from 'react-dom';
import { Button } from './ui/button';

interface Props {
    type: 'logIn' | 'signUp';
}

function AuthFormBtn({ type }: Props) {
    const { pending } = useFormStatus();

    return (
        <Button disabled={pending}>
            {type === 'logIn' ? 'Log In' : 'Sign Up'}
        </Button>
    );
}

export default AuthFormBtn;
