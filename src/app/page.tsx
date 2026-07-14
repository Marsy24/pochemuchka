const questions = [
  { id: 1, title: "Зачем нужен Next.js?" },
  { id: 2, title: "Почему TypeScript исчезает в runtime?" },
  { id: 3, title: "Когда нужен Zod?" },
];

export default function HomePage() {
  return (
    <main>
      <h1>Почемучка</h1>
      <p>Учебный проект про понимание причин, а не магию инструментов.</p>
    </main>
  );
}
