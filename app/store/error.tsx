"use client"

interface ErrorType {
    error: {
        message: string
    };
    reset: () => void;
}

function ProductsError({error, reset}: ErrorType) {
    console.log(error.message, reset);
    
  return (
    <>
    <div className="container mx-auto flex items-center gap-2 font-semibold text-gray-600 w-full max-w-7xl px-4">
        <h2>Something went wrong! - {error.message}</h2>
        <button
        onClick={()=>{
            reset()
        }}
        >
            Try again
        </button>
    </div>
    </>
  )
}

export default ProductsError