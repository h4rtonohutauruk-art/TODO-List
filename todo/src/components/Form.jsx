'use client'

function Form(){
    const handleSubmit= (event) => {
        event.preventDefault();
        // reset the form
        event.target.reset();
    };
    return (
        <form className="form" onSubmit={handleSubmit}>
            <label htmlFor="todo">
                <input type="text" name="todo" id="todo" placeholder="Write your next task"></input>
            </label>
            <button>
                <span className="visually-hidden">
                </span>
                <svg className="icon_plus" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"/></svg>    
            </button>
        </form>
    )
}

export default Form;