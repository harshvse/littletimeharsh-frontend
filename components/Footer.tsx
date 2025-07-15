interface Props {
  className?: string;
}

export default function Footer({ className = "" }: Props) {
  return (
    <div className={`${className}`}>
      <div className="flex flex-col items-center justify-center text-center p-4 bg-primary text-secondary">
        <p className="text-xl uppercase">
          Like the content? Sign up to my newsletter
        </p>
        <input
          type="email"
          name="email"
          id="email"
          className="bg-secondary text-primary placeholder:text-accent-900 px-4 py-2 mt-4 w-full max-w-md focus:outline-none"
          placeholder="Enter your email"
        />
        <div className="mt-4">
          <p className="text-sm">Made with ❤️ by Harsh Verma</p>
        </div>
      </div>
    </div>
  );
}
