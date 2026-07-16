function FloatingHearts() {
  return (
    <>
      <div className="absolute top-24 left-16 w-4 h-4 rounded-full bg-pink-400 animate-pulse"></div>

      <div className="absolute top-56 right-20 w-5 h-5 rounded-full bg-purple-400 animate-bounce"></div>

      <div className="absolute bottom-40 left-24 w-3 h-3 rounded-full bg-pink-300 animate-ping"></div>

      <div className="absolute bottom-20 right-40 w-6 h-6 rounded-full bg-pink-500 animate-pulse"></div>

      <div className="absolute top-1/3 left-1/2 w-4 h-4 rounded-full bg-white/30 animate-bounce"></div>
    </>
  );
}

export default FloatingHearts;