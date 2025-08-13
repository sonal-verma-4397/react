import React from 'react'

const HooksDemo2 = () => {

    function formHandler(event) {
        event.preventDefault()
    }
    return (
        <>
            <h1>hook</h1>
            <div align="center">
                <form method="post" onSubmit={formHandler}>
                    <table>
                        <tbody>
                            <tr>
                                <td>user name</td><input type="text" name="unm" id="" />
                            </tr>
                            <tr>
                                <td>password</td><input type="password" name="pwd" id="" />
                            </tr>
                        </tbody>
                    </table>
                    <button type='submit'>submit</button>

                </form>
            </div>
        </>
    )
}

export default HooksDemo2