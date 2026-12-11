type BlockProps = {
  type: "empty" | "snake" | "apple";
};

function Block({ type }: BlockProps) {
  let color = "bg-background";

  if (type === "snake") {
    color = "bg-[#91CE77]";
    //color = "bg-black";
  }

  if (type === "apple") {
    color = "bg-[#FF7777]";
    //color = "bg-black";
  }

  return (
    <div className={`h-[20px] w-[20px] border-[3px] border-background ${color}`} />
  );
}
export default Block;
