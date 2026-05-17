export default function PageBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <img
        src="/images/ezgif-frame-001.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />
    </div>
  );
}
