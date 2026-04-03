
interface ITrend {
  diff: number,
  text: string,
}

export default function Trend(props: ITrend) {
  let pos = props.diff >= 0;
  let str = `${Math.abs(props.diff)}${props.text}`;

  return (
    <>
      <div className="flex items-center gap-1 text-xs font-bold">
        <img src={pos ? "/images/icon-up.svg" : "/images/icon-down.svg"} alt="icon" />
        <p className={pos ? "text-zs-grn" : "text-zs-red"}>{str}</p>
      </div>
    </>
  );
}
