import React from 'react'

const WhyThis = () => {
    return (
        <div className=' max-w-7xl m-auto py-10 tracking-wider'>

            <div className='main flex justify-center items-center py-18'>
                <h1 className='text-center text-3xl font-bold font-starter '> Why This Platform ? </h1>
            </div>

            <div className="data flex items-center justify-center gap-12">

                <div className="card flex flex-col gap-1">
                    <div className="number font-number text-6xl font-bold tracking-wider bg-clip-text text-transparent bg-linear-to-b from-green-600 to-green-800"> 70% </div>
                    <div className="about max-w-2xl">
                        <p className='text-gray-600 font-light max-w-80 tracking-wider' > Students hesitate to report
                            complaints formally </p>
                    </div>
                </div>

                

                <div className="card flex flex-col gap-1">
                    <div className="number font-number text-6xl font-bold tracking-wider bg-clip-text text-transparent bg-linear-to-b from-green-600 to-green-800"> +60% </div>
                    <div className="about max-w-2xl">
                        <p className='text-gray-600 font-light max-w-80 tracking-wider' > Increase in unresolved student grievances (2023-24) </p>
                    </div>
                </div>





                <div className="card flex flex-col gap-1">
                    <div className="number font-number text-6xl font-bold tracking-wider bg-clip-text text-transparent bg-linear-to-b from-green-600 to-green-800"> 85% </div>
                    <div className="about max-w-2xl">
                        <p className='text-gray-600 font-light max-w-80 tracking-wider' > Students want an anonymous, safe
channel for complaints </p>
                    </div>
                </div>



            </div>

        </div>
    )
}

export default WhyThis