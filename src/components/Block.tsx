type BlockProps = {
  type: "empty" | "snake" | "apple";
};

function Block({ type }: BlockProps) {
  let color = "bg-white";

  if (type === "snake") {
    color = "bg-[#3B913B]";
  }

  if (type === "apple") {
    color = "bg-[#FF6666]";
  }

  return (
    <div className={`h-[20px] w-[20px] border border-gray-300 ${color}`} />
  );
}
export default Block;