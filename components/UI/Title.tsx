interface Props {
  className?: string;
  count?: number;
}

export default function Title({ className = "", count }: Props) {
  return (
    <div className="flex m-0 p-0 font-bold justify-start items-start tracking-tighter">
      <div>Blog</div>
      {count !== undefined && (
        <div className="text-lg tracking-tight">({count})</div>
      )}
    </div>
  );
}
