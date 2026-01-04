const courses = [
  { id: 1, title: "Belajar Next.js" },
  { id: 2, title: "Belajar Spring Boot" },
];

export default function Courses() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Courses</h2>

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <div key={course.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{course.title}</h3>
            <button className="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Lihat
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
