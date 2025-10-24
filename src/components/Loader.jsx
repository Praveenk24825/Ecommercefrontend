export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-16 h-16 border-4 border-gray-300 border-t-purple-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-gray-600 text-lg font-medium">Loading...</p>
    </div>
  );
}
