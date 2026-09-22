import { apples } from "@/game/Apple";
import Block from "./Block";      
import { Position } from "@/types/Position";


type GridProps = {
  snake: Position[];
  apple: Position;
};

const GRID_LENGTH = 900;
export function getGridSize(){
    return Math.sqrt(GRID_LENGTH);
}


export default function Grid({ snake, apple }: GridProps) {
    return(
        <div
            className="grid border-2 border-black"
            style={{
                gridTemplateColumns: "repeat(30, 20px)",
            }}
        >


        {Array.from({ length: GRID_LENGTH }).map((_, index) => {
            const x = index % 30;
            const y = Math.floor(index / getGridSize());
            
            let type: "empty" | "snake" | "apple" = "empty";

            const isSnake = snake.some(
                (position) => position.x === x && position.y === y
            );
            
            if (isSnake){
                type = "snake";
            }

            const isApple = apples.some(
                (apple) => apple.x === x && apple.y === y
            );

            if (isApple) {
                type = "apple";
            }


            return <Block key={index} type={type} />;
        })}
        </div>
    )
}