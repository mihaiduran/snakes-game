import Grid from "./Grid";
import { snake } from "@/game/Snake";
import { createApplePosition } from "@/game/Apple";

export default function Game() {
  const apple = createApplePosition();
  
  return (
    <>  
        <header>
          <h1><b>SnakesGame</b></h1>
        </header>
      
        <main className="flex min-h-screen items-center justify-center">

          <Grid snake={snake} apple={apple} />


            


            

        </main>
    </>

  );
}