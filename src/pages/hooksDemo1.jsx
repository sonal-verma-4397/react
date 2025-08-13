import React, { useState } from 'react'

const HooksDemo1 = () => {
    const [count, setCount] = useState(0)

    function btnClick() {
        setCount(count + 1)
        console.log(count);

    }
    return (
        <>
            <div>hooks Demo 1</div>
            <div>
                count:{count} <br />
                <button onClick={() => setCount(count + 1)} className='btn btn-primary'>button</button>
            </div>

        </>
    )
}

export default HooksDemo1