'use client';

import { PlusIcon } from '@radix-ui/react-icons';
import { Button } from './ui/button';
import { ReactNode, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from './ui/dialog';
import PetForm from './pet-form';
import { flushSync } from 'react-dom';

interface Props {
    actionType: 'add' | 'edit' | 'checkout';
    children?: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
}

function PetButton({ actionType, children, onClick, disabled }: Props) {
    const [isFormOpen, setIsFormOpen] = useState(false);

    if (actionType === 'checkout')
        return (
            <Button variant='secondary' onClick={onClick} disabled={disabled}>
                {children}
            </Button>
        );

    return (
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                {actionType === 'add' ? (
                    <Button size='icon'>
                        <PlusIcon className='h-10 w-10' />
                    </Button>
                ) : (
                    <Button variant='secondary'>{children}</Button>
                )}
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {actionType === 'add' ? 'Add a new pet' : 'Edit pet'}
                    </DialogTitle>
                </DialogHeader>

                <PetForm
                    actionType={actionType}
                    onFormSubmission={() =>
                        flushSync(() => {
                            setIsFormOpen(false);
                        })
                    }
                />
            </DialogContent>
        </Dialog>
    );
}

export default PetButton;
