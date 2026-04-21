import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import * as z from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

// npm install react-hook-form zod @hookform/resolvers

const registerSchema = z
  .object({
    username: z
      .string()
      .min(3, 'Must be at least 3 characters long')
      .max(10, 'Must be at most 10 characters long')
      .regex(/^[A-Za-z1-9]+$/, 'Only alphanumeric characters allowed'),
    email: z.email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords don't match",
    path: ['confirm'],
  });

export function Register({ ...props }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
  });

  const submitLogic = async (data) => {
    try {
      await fetch('https://retoolapi.dev/x8cdrs/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      alert('Registration successful!');
    } catch (err) {
      const message = err.response?.data?.message || 'Something went Wrong';
      console.error(`${message}`);
    }
  };

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(submitLogic)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor='username'>Username</FieldLabel>
              <Input
                id='username'
                type='text'
                placeholder='John Doe'
                {...register('username')}
              />
              {errors.username && <FieldError>{errors.username.message}</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor='email'>Email</FieldLabel>
              <Input
                id='email'
                type='email'
                placeholder='m@example.com'
                {...register('email')}
              />
              <FieldDescription>
                We&apos;ll use this to contact you. We will not share your email with
                anyone else.
              </FieldDescription>
              {errors.email && <FieldError>{errors.email.message}</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor='password'>Password</FieldLabel>
              <Input id='password' type='password' {...register('password')} />
              <FieldDescription>Must be at least 8 characters long.</FieldDescription>
              {errors.password && <FieldError>{errors.password.message}</FieldError>}
            </Field>
            <Field>
              <FieldLabel htmlFor='confirm'>Confirm Password</FieldLabel>
              <Input id='confirm' type='password' {...register('confirm')} />
              <FieldDescription>Please confirm your password.</FieldDescription>
              {errors.confirm && <FieldError>{errors.confirm.message}</FieldError>}
            </Field>
            <FieldGroup>
              <Field>
                <Button type='submit' disabled={isSubmitting}>
                  {isSubmitting ? 'Creating Account ...' : 'Create Account'}
                </Button>
                <FieldDescription className='px-6 text-center'>
                  Already have an account? <a href='#'>Sign in</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
