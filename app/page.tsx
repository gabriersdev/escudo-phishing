import {renderText} from "@/libs/util";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFDBDB] flex flex-col justify-center px-8 md:px-32 lg:px-64 py-16">
      <main className="flex flex-col gap-12 max-w-[1200px]">
        <h1 className="text-title max-w-[800px]">Oops! Você caiu em um ataque de phishing.</h1>
        
        <div className="flex flex-col gap-2">
          <span className="text-counter-tag">contador</span>
          {/*TODO - implementar animacao para carregamento dos numeros de pessoas que cairam. Suportar até 10 mil pessoas, mas mostrar, por padrao apenas 3 caracteres tal qual aparece agora. Se aumentar, passar de 999, ai passar a utilizar outras casas. Se passar de 10 mil aqui e lá embaixo informar que mais de 10 mil pessoas abriram o link*/}
          <div className="flex">
            <div className="counter-box">0</div>
            <div className="counter-box">0</div>
            <div className="counter-box">7</div>
          </div>
          
          {/*TODO - implementar lógica e usar o extenso.js (não alterar package.json DIRETAMENTE) para interpretar o número de pessoas que caíram: npm install extenso import extenso from 'extenso' extenso(123)*/}
          <p className="text-counter-subtitle mt-2">Você e outras seis pessoas também abriram este link.</p>
        </div>
        
        <div className="flex flex-col gap-2 mt-4">
          <p className="text-discover max-w-[900px]">
            Descubra o que é phishing, como se proteger e reconhecer ataques como esse <Link href={"#"}><b>acompanhando o projeto Escudo</b></Link>.
          </p>
          <p className="text-footer-link mt-2">{renderText("^ Este link te leva para instagram.com/escudo.ifmg")}</p>
        </div>
      </main>
    </div>
  );
}
