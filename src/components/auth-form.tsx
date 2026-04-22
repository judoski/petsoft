'use client';

import { logIn, signUp } from '@/actions/actions';
import { Input } from './ui/input';
import { Label } from './ui/label';
import AuthFormBtn from './auth-form-btn';
import { useFormState } from 'react-dom';

interface Props {
    type: 'logIn' | 'signUp';
}

function AuthForm({ type }: Props) {
    const [signUpError, dispatchSignUp] = useFormState(signUp, undefined);
    const [logInError, dispatchLogin] = useFormState(logIn, undefined);

    return (
        <form action={type === 'logIn' ? dispatchLogin : dispatchSignUp}>
            <div className='space-y-1'>
                <Label htmlFor='email'>Email</Label>
                <Input
                    id='email'
                    name='email'
                    type='email'
                    required
                    maxLength={100}
                />
            </div>

            <div className='mb-4 mt-2 space-y-1'>
                <Label htmlFor='password'>Password</Label>
                <Input id='password' name='password' type='password' required />
            </div>

            <AuthFormBtn type={type} />

            {signUpError && (
                <p className='text-red-500 text-sm mt-2'>
                    {signUpError.message}
                </p>
            )}

            {logInError && (
                <p className='text-red-500 text-sm mt-2'>
                    {logInError.message}
                </p>
            )}
        </form>
    );
}

export default AuthForm;
