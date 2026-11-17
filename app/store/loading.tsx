function LoadingPage() {
  return (
    <>
        <div>
          <div className="container mx-auto flex items-center gap-2 font-semibold text-gray-600 w-full max-w-7xl px-4">
            <div className="w-4 h-4 border-3 border-gray-300 border-t-indigo-500 rounded-full animate-spin" />
            درحال بارگذاری...
          </div>
        </div>
    </>
  );
}

export default LoadingPage;