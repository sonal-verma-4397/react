import React from 'react'
import { Link, useParams } from 'react-router-dom'

const DynamicRoute = () => {
    const name = useParams()
    console.log(name.nm)
    return (
        <>
            <div>dynamicRouteDemo</div>

        </>
    )
}

export default DynamicRoute