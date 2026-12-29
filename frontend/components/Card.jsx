export default function Card({ title, description, buttonText }) {
  return (
    <div className="rounded-lg bg-gray-200 p-6 text-gray-900">
      <div className="mb-4 h-40 w-full rounded bg-gray-400"></div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-2">{description}</p>
      {buttonText && (
        <button className="mt-4 rounded bg-gray-400 px-4 py-2">
          {buttonText}
        </button>
      )}
    </div>
  );
}