// function TODO Hero 
function TODOHero({todos_completed, total_todos}){
    return (
        <section className="count_item_container">
            <div>
                <p className="text_large">Task Done</p>
                <p className="text_small">Keep it up</p>
            </div>
            <div>
                <svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="50" fill="green"/>
                    <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-size="40" fill="white">0/0</text>
                </svg>
            </div>
        </section>
    )
}

export default TODOHero;