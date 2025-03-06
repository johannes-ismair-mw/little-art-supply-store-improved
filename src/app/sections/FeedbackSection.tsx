'use client';

import clsx from 'clsx';
import { useState } from 'react';

export const FeedbackSection = () => {
  const [errors, setErrors] = useState<string[]>([]);
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmitHandler = (event: any) => {
    event.preventDefault();
    const feedback = event.target[0].value;
    const firstname = event.target[1].value;
    const lastname = event.target[2].value;

    const newErrors = [];
    if (!feedback) newErrors.push('feedback');
    if (!firstname) newErrors.push('firstname');
    if (!lastname) newErrors.push('lastname');
    setErrors(newErrors);
    setSubmittedSuccessfully(newErrors.length === 0);

    setTimeout(() => {
      const alertBox = document.querySelector('[role="alert"]');
      if (alertBox) {
        const anchor = alertBox.querySelector('a');
        if (anchor) anchor.focus();
      }
    });
  };

  return (
    <section className="border-gray-line border-t bg-white py-6 lg:py-24">
      <div className="container">
        <div className="flex flex-col items-center">
          <h2 className="mb-8 text-center text-xl font-bold sm:text-2xl lg:text-left lg:text-3xl">
            We&apos;d love to hear your{' '}
            <span className="text-primary">feedback</span>!
          </h2>
          <form
            className="space-2 grid w-full grid-cols-1 gap-6 md:grid-cols-4 lg:mx-32 lg:px-24"
            onSubmit={onSubmitHandler}
          >
            <div role="status" className="md:col-span-full">
              {submittedSuccessfully && (
                <div className="border-green-dark bg-green-light rounded-2xl border px-4 py-3">
                  <strong>Feedback sent successfully!</strong>
                </div>
              )}
            </div>
            {errors.length > 0 && (
              <div
                role="alert"
                className="border-red-dark bg-red-light rounded-2xl border px-4 py-3 md:col-span-full"
              >
                <strong>There are some errors</strong>
                <ul className="list-disc px-5">
                  {errors.includes('feedback') && (
                    <li>
                      <a href="#feedback" className="underline">
                        Feedback
                      </a>{' '}
                      is required
                    </li>
                  )}
                  {errors.includes('firstname') && (
                    <li>
                      <a href="#firstname" className="underline">
                        Firstname
                      </a>{' '}
                      is required
                    </li>
                  )}
                  {errors.includes('lastname') && (
                    <li>
                      <a href="#lastname" className="underline">
                        Lastname
                      </a>{' '}
                      is required
                    </li>
                  )}
                </ul>
              </div>
            )}
            <div className="md:col-span-full">
              <label htmlFor="feedback" className="sr-only">
                Feedback
              </label>
              <textarea
                id="feedback"
                placeholder="Enter your feedback here..."
                className={clsx(
                  'w-full rounded-2xl border border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-500',
                  { 'border-red-dark': errors.includes('lastname') }
                )}
                rows={6}
                aria-invalid={errors.includes('feedback')}
                aria-describedby="feedback-error"
              />
              {errors.includes('feedback') && (
                <span id="feedback-error" className="text-red-dark text-sm">
                  Feedback is required
                </span>
              )}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="firstname">Your firstname:</label>
              <input
                id="firstname"
                className={clsx(
                  'w-full rounded-full border border-gray-300 px-3 py-2 text-gray-700',
                  { 'border-red-dark': errors.includes('firstname') }
                )}
                aria-invalid={errors.includes('firstname')}
                aria-describedby="firstname-error"
              />
              {errors.includes('firstname') && (
                <span id="firstname-error" className="text-red-dark text-sm">
                  Firstname is required
                </span>
              )}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="lastname">Your lastname:</label>
              <input
                id="lastname"
                className={clsx(
                  'w-full rounded-full border border-gray-300 px-3 py-2 text-gray-700',
                  { 'border-red-dark': errors.includes('lastname') }
                )}
                aria-invalid={errors.includes('lastname')}
                aria-describedby="lastname-error"
              />
              {errors.includes('lastname') && (
                <span id="lastname-error" className="text-red-dark text-sm">
                  Lastname is required
                </span>
              )}
            </div>
            <button
              type="submit"
              className="bg-primary border-primary hover:border-primary hover:text-primary cursor-pointer rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent md:col-start-4"
              aria-label="Send Feedback"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
