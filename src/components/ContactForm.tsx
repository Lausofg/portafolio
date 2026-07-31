'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Enter a valid email address.'),
  message: z.string().min(10, 'Tell me a bit about your project.'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    reset();
    console.log('Contact form submitted', values);
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="grid gap-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm text-text">
          <span>Name</span>
          <input
            type="text"
            {...register('name')}
            className="rounded-3xl border border-borderSoft bg-surface px-4 py-3 text-sm text-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
          {errors.name ? <span className="text-xs text-red-600">{errors.name.message}</span> : null}
        </label>
        <label className="grid gap-2 text-sm text-text">
          <span>Email</span>
          <input
            type="email"
            {...register('email')}
            className="rounded-3xl border border-borderSoft bg-surface px-4 py-3 text-sm text-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
          {errors.email ? <span className="text-xs text-red-600">{errors.email.message}</span> : null}
        </label>
      </div>
      <label className="grid gap-2 text-sm text-text">
        <span>Message</span>
        <textarea
          rows={5}
          {...register('message')}
          className="rounded-[1.75rem] border border-borderSoft bg-surface px-4 py-4 text-sm text-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
        {errors.message ? <span className="text-xs text-red-600">{errors.message.message}</span> : null}
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-3xl bg-text px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitSuccessful ? 'Sent successfully' : 'Send message'}
      </button>
    </motion.form>
  );
}
