import { Button } from './ui/button';

interface Props {
    actionType: 'add' | 'edit';
}

function PetFromBtn({ actionType }: Props) {
    return (
        <Button type='submit' className='mt-5 self-end'>
            {actionType === 'add' ? 'Add a new Pet' : 'Edit pet'}
        </Button>
    );
}

export default PetFromBtn;
