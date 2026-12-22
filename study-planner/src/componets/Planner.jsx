import { activities } from "../data/activities";
import "./Planner.css"
import StudyCard from "./StudyCard";
import { useState, useEffect } from "react";

export default function Planner(){
    const [items, setItems] = useState ([]);
    // const items = [];
    const [loading, setLoading] = useState(true);
    // const loading = true;

    useEffect(function(){
        setTimeout(function(){
            setItems(activities)
            setLoading(false)
        },700)
    }, [])//The empty array means that this will be executed once 

    


    return(
        <main id="activities">
            { loading ? (
                <p>Loading activities</p>
            ) : (
                <div className="cards">
                    {items.map(function (activity){
                        return <StudyCard key={activity.id} activity={activity} />
                    })}
                </div>
            )
            }
        </main>
    )
}