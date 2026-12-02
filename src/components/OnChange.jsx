import React, { useState } from 'react'

function OnChange({products}) {
    const [search, setSearch] = useState("");

    const productsFilter = products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <h1 className='text-center my-10 text-3xl'>Explore products</h1>
            <div className='w-3xl mx-auto'>
                {/* Search bar */}
                <div className='mb-5'>
                    <input
                        type="text"
                        onChange={(event) => {setSearch(event.target.value)}}
                        className='py-3 px-5 rounded-full border outline-0' placeholder='Typing....'/>
                </div>
                {productsFilter.length > 0 ? (
                    productsFilter.map((product) => (
                        <div key={product.id} className='mb-3'>
                            <div className='flex justify-between'>

                                <p>{product.name}</p>
                                <div className='w-12 h-12 overflow-hidden'>
                                    <img className='w-100' src={product.image} alt="" />
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div>
                        Product not found
                    </div>
                )}
            </div>
        </div>
    )
}

export default OnChange