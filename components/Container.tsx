interface childrenType {
    children: React.ReactNode;
}

function Container({children}: childrenType) {
  return (
    <>
    <div className="container mx-auto space-x-auto px-2 py-4  sm:px-6 md:px-8 lg:px-10 mt-15">
        {children}
    </div>
    </>
  )
}

export default Container