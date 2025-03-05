export const FeedbackSection = () => {
  return (
    <section className="border-gray-line border-t bg-white py-6 lg:py-24">
      <div className="container">
        <div className="flex flex-col items-center rounded-lg p-4 sm:p-0">
          <h2 className="mb-8 text-center text-xl font-bold sm:text-2xl lg:text-left lg:text-3xl">
            We&apos;d love to hear your{' '}
            <span className="text-primary">feedback</span>!
          </h2>
          <form className="space-2 grid w-full grid-cols-1 gap-6 px-24 md:grid-cols-2 lg:mx-32 lg:grid-cols-4">
            <div className="col-span-full">
              <label htmlFor="feedback-textarea" className="sr-only">
                Feedback
              </label>
              <textarea
                id="feedback-textarea"
                placeholder="Enter your feedback here..."
                className="w-full rounded-2xl border border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-500"
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="firstname">Your firstname:</label>
              <input
                id="firstname"
                className="w-full rounded-full border border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-500"
                required
              />
            </div>
            <div className="col-span-2">
              <label htmlFor="lastname">Your lastname:</label>
              <input
                id="lastname"
                className="w-full rounded-full border border-gray-300 px-3 py-2 text-gray-700 placeholder-gray-500"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-primary border-primary hover:border-primary hover:text-primary col-start-4 cursor-pointer rounded-full border px-4 py-2 font-semibold text-white hover:bg-transparent"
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
