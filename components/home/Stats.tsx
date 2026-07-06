import Container from "../ui/Container";
import StatCard from "../ui/StatCard";

const stats = [
  {
    number: "200+",
    title: "طلبہ",
  },
  {
    number: "5+",
    title: "اساتذہ",
  },
  {
    number: "10+",
    title: "کورسز",
  },
  {
    number: "40+",
    title: "ممالک",
  },
];

export default function Stats() {
  return (
    <section className="py-24 bg-green-700">

      <Container>

        <div className="grid md:grid-cols-4 gap-8">

          {stats.map((stat, index) => (
            <StatCard
              key={index}
              number={stat.number}
              title={stat.title}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}