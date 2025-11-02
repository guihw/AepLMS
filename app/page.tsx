import BrowseCurso from "@/components/BrowseCurso";
import CursoCard from "@/components/cursocard";
import MenuBar from "@/components/MenuBar";
import { cursos } from "@/mock/mockdata";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <BrowseCurso 
      cursos={cursos}
      />
    </div>
  );
}
