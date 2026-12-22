import BlockPicker from "./BlockPicker";
import "./StudyCard.css"


export default function StudyCard(props){
    const activity = props.activity;
    

    return(
        <article>
            <p className="category">{activity.category}</p>
            <h2>{activity.title}</h2>
            <p>{activity.minutes}</p>
            <BlockPicker/>
        </article>
    )
}