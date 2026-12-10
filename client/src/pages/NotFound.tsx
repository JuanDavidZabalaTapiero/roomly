function NotFound() {
  return (
    <>
      <title>Página no encontrada | Roomly</title>
      <section className="flex min-h-[55vh] items-center justify-center">
        <div className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-12">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
            404
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            La página que buscas no existe.
          </p>
        </div>
      </section>
    </>
  );
}

export default NotFound;
