import BlockPicker from "./BlockPicker";
import "./StudyCard.css"


export default function StudyCard(){
    const activity = {
        title: "Read the notes", 
        category: "Review",
        minutes: 20
    };

    return(
        <article>
            <p className="category">{activity.category}</p>
            <h2>{activity.title}</h2>
            <p>{activity.minutes}</p>
            <BlockPicker/>
        </article>
    )
}