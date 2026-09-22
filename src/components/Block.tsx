type BlockProps = {
  type: "empty" | "snake" | "apple";
};

function Block({ type }: BlockProps) {
  let color = "bg-black";

  if (type === "snake") {
    //color = "bg-[#3B913B]";
    color = "bg-white";
  }

  if (type === "apple") {
    color = "bg-[#FF6666]";
    //color = "bg-white";
  }

  return (
    <div className={`h-[20px] w-[20px] border-[0.8px] border-white ${color}`} />
  );
}
export default Block;