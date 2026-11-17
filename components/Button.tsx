function Button({ buttonText }: { buttonText: string }) {
  return (
    <>
      <button className="bg-sky-600 text-white py-1 px-2 md:py-2 md:px-4 text-xs md:text-lg font-bold border-2 border-sky-500 rounded-lg cursor-pointer">
        {buttonText}
      </button>
    </>
  );
}

export default Button;
