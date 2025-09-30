// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-8">
      <h1 className="text-4xl font-bold text-violet-700 mb-6">
        My Gallery
      </h1>
      <p className="text-gray-600 mb-8 text-center max-w-xl">
        A simple homepage with one picture in the center.
      </p>
      <img
        src="lali1"
        alt="Single Gallery"
        className="rounded-lg shadow-lg max-w-md w-full"
      />
    </main>
  );
}
