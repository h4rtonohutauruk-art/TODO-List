function TODOList({todos}){
    return <oL className='todo_list'>
                {todos && todos.length > 0 ? (
                    todos.map((item, index)=> <Item key={index} item={item} />)
                ) : (<p className="">Seems lonely in here, what are you up yo ?</p>
                )}
            </oL>
}

function Item({item}){
    return (
        <li id={item?.id} className="todo-item">
            <button className="todo_items_left">
                <svg>
                    <circle cx="11.998" cy="11.998" fillRule="nonzero" r="9.998"></circle>
                </svg>
                <p>{item?.title}</p>
            </button>
            <div className="todo_items_right">
                <button>
                    <span className="visually-hidden">Edit</span>
                    <path d=""></path>
                </button>
                <button>
                    <span className="visually-hidden">Delete</span>
                    <svg>
                        <path d=""></path>
                    </svg>
                </button>
            </div>
        </li>
    )
}

export default TODOList;