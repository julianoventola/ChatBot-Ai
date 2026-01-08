type DotType = {
  color?: string;
  animation?: string;
};

function Dot({ color, animation }: DotType) {
  const classUse = `w-2 h-2 rounded-full ${color} animate-pulse ${animation}`;
  return <div className={classUse}></div>;
}

function TypingIndicator() {
  return (
    <>
      <div className="flex gap-1 px-3 py-3 bg-gray-200 rounded-xl self-start">
        <Dot color="bg-pink-500" />
        <Dot color="bg-yellow-500" animation="[animation-delay:0.2s]" />
        <Dot color="bg-cyan-500" animation="[animation-delay:0.4s]" />
      </div>
    </>
  );
}

export default TypingIndicator;
