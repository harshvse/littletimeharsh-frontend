interface Props {
  className?: string;
}

export default function Title({ className = "" }: Props) {
  return (
    <div className="flex m-0 p-0 font-bold justify-start items-start tracking-tighter">
      <div>Blog</div>
      <div className="text-lg tracking-tight">(25)</div>
    </div>
  );
}
