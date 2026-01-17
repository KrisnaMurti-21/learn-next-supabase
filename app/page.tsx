// app/page.tsx
import prisma from "../lib/prisma"; // ✅ Menggunakan singleton instance yang benar
import { addTodo, deleteTodo, toggleTodo } from "./actions";

export default async function Home() {
  // Inisialisasi variabel untuk data dan error sesuai panduan kritis
  let todos: Array<{
    id: number;
    title: string;
    completed: boolean;
    createdAt: Date;
  }> = [];
  let error = null;

  try {
    // READ: Mengambil data dengan try-catch block
    todos = await prisma.todo.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (e) {
    console.error("Error fetching todos:", e);
    error =
      "Gagal memuat data. Pastikan DATABASE_URL sudah dikonfigurasi dengan benar di .env.";
  }

  return (
    <main className="max-w-md mx-auto mt-20 p-6 bg-white shadow-xl rounded-2xl text-slate-800">
      <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">
        Task Manager (Prisma 7)
      </h1>

      {/* ERROR HANDLING UI */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>{error}</p>
        </div>
      )}

      {/* FORM CREATE */}
      <form action={addTodo} className="flex gap-2 mb-8">
        <input
          name="title"
          type="text"
          placeholder="Tulis tugas baru..."
          className="flex-1 border-2 border-slate-200 p-2 rounded-lg focus:outline-indigo-500"
          required
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Simpan
        </button>
      </form>

      {/* LIST DATA */}
      <ul className="space-y-3">
        {todos.length === 0 && !error ? (
          <p className="text-center text-slate-400">
            Belum ada tugas. Silakan tambah di atas.
          </p>
        ) : (
          todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100"
            >
              <span
                className={
                  todo.completed ? "line-through text-slate-400" : "font-medium"
                }
              >
                {todo.title}
              </span>

              <div className="flex gap-3">
                {/* UPDATE ACTION */}
                <form action={toggleTodo.bind(null, todo.id, todo.completed)}>
                  <button
                    type="submit"
                    className={`text-xl ${todo.completed ? "text-green-500" : "text-slate-300"}`}
                  >
                    {todo.completed ? "✅" : "🔘"}
                  </button>
                </form>

                {/* DELETE ACTION */}
                <form action={deleteTodo.bind(null, todo.id)}>
                  <button
                    type="submit"
                    className="text-red-400 hover:text-red-600 transition"
                  >
                    🗑️
                  </button>
                </form>
              </div>
            </li>
          ))
        )}
      </ul>
    </main>
  );
}
