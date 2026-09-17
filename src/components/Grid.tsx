import Block from "./Block";      
import { snake } from "../game/Snake";
import { Position } from "@/types/Position";

type GridProps = {
  snake: Position[];
  apple: Position;
};


export default function Grid({ snake, apple }: GridProps) {
    return(
        <div
            className="grid"
            style={{
                gridTemplateColumns: "repeat(30, 20px)",
            }}
        >


        {Array.from({ length: 900 }).map((_, index) => {
            const x = index % 30;
            const y = Math.floor(index / 30);
            
            let type: "empty" | "snake" | "apple" = "empty";

            const isSnake = snake.some(
                (position) => position.x === x && position.y === y
            );
            
            if (isSnake){
                type = "snake";
            }

            if (apple.x === x && apple.y === y) {
                type = "apple";
            }


            return <Block key={index} type={type} />;
        })}
        </div>
    )
}