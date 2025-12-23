import React from "react";
import { motion } from "framer-motion";
import {
  Plane,
  Hotel,
  Utensils,
  MapPin,
  AlertTriangle,
  Users,
  Ticket,
  Camera,
  Smile
} from "lucide-react";


export default function App() {
  return (
    <div className="page">
      <section className="hero">
        <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          Английский для путешествий
        </motion.h1>
        <p>Живой разговорный английский для уверенных поездок за границу</p>
      </section>

      <section className="section">
        <h2>Для кого курс</h2>
        <div className="grid">
          <Card icon={Users} title="4–5 класс" />
          <Card icon={Users} title="6–8 класс" />
        </div>
      </section>

      <section className="section">
        <h2>Программа курса</h2>
        <div className="grid">
          <Card icon={Plane} title="Аэропорт без стресса" />
          <Card icon={Hotel} title="Отель" />
          <Card icon={Utensils} title="Кафе и рестораны" />
          <Card icon={MapPin} title="Ориентирование" />
          <Card icon={AlertTriangle} title="Экстренные случаи" />
          <Card icon={Ticket} title="Экскурсии" />
          <Card icon={Camera} title="Туризм" />
          <Card icon={Smile} title="Дружба" />
        </div>
      </section>

      <section className="cta">
        <h2>Набор открыт!</h2>
        <button>Записаться на курс</button>
      </section>
    </div>
  );
}

function Card({ icon: Icon, title }) {
  return (
    <div className="card">
      <Icon />
      <h3>{title}</h3>
    </div>
  );
}