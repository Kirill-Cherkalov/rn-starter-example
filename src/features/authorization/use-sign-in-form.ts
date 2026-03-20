import { arktypeResolver } from '@hookform/resolvers/arktype';
import { type } from 'arktype';
import { useForm } from 'react-hook-form';

import { useSignIn } from 'src/entities/authorization';

type FormData = {
    email: string;
    password: string;
};

const schema = type({
    email: 'string.email',
    password: 'string>1',
});

export const useSignInForm = () => {
    const { signIn, isLoading } = useSignIn();
    const {
        register,
        setValue,
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            email: '',
            password: '',
        },
        resolver: arktypeResolver(schema),
    });
    const onSubmit = (data: FormData) => {
        signIn(data);
    };

    return {
        register,
        setValue,
        handleSubmit: handleSubmit(onSubmit),
        control,
        reset,
        errors,
        isLoading,
    };
};
