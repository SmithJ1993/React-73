import { activities } from "../data/activities";
import "./Planner.css"

export default function Planner(){
    return(
        <main id="activities">
            <ul>
                {activities.map}
            </ul>

        </main>
    )
}