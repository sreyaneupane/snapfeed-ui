const colors = ["bg-teal-600", "bg-rose-600", "bg-amber-600", "bg-indigo-600", "bg-emerald-600"];

export default function Avatar({ name, size = "size-10" }: { name: string; size?: string }) {
  const color = colors[(name.charCodeAt(0) + name.length) % colors.length];
  return (
    <div aria-hidden className={`${size} ${color} grid shrink-0 place-items-center rounded-full font-semibold uppercase`}>
      {name[0]}
    </div>
  );
}