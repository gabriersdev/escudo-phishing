"use client";

import {useEffect, useRef, useState} from "react";
import {renderText} from "@/libs/util";
import Link from "next/link";
import moment from "moment/moment";

moment.locale("pt-br");

export default function Home() {
  const [targetCount, setTargetCount] = useState<number>(0);
  const [count, setCount] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  
  const url = useRef<string>("https://www.instagram.com/escudo.ifmg");
  const website = useRef<string>("https://escudo.sabara.app.br");
  
  const datetimeInitCount = useRef<string>(process.env.NEXT_PUBLIC_DATETIME_INIT_COUNT || "2026-10-20T00:00:00");
  const datetimeFinishAction = useRef<string>(process.env.NEXT_PUBLIC_DATETIME_FINISH_ACTION || "2026-11-30T00:00:00");
  const [actionHasFinished, setActionHasFinished] = useState<boolean>(false);
  
  useEffect(() => {
    if (datetimeFinishAction.current) setActionHasFinished(moment(datetimeFinishAction.current).diff(moment(), "seconds") <= 0);
  }, [datetimeFinishAction]);
  
  useEffect(() => {
    async function fetchVisits() {
      try {
        const hasRegistered = localStorage.getItem("escudo-phishing-action-register");
        let response;
        
        // Já acessou ou a ação encerrou, apenas busca o valor
        if (hasRegistered === "OK" || actionHasFinished) {
          response = await fetch("/api/visits");
        } else {
          // Novo acesso, registra
          response = await fetch("/api/visits", {method: "POST"});
          if (response.ok) localStorage.setItem("escudo-phishing-action-register", "OK");
        }
        
        const data = await response.json();
        if (data && typeof data.count === "number") setTargetCount(data.count);
        //
      } catch (error) {
        console.error("Erro ao processar visitas:", error);
      } finally {
        setIsLoaded(true);
      }
    }
    
    fetchVisits().then();
  }, []);
  
  useEffect(() => {
    if (targetCount === 0) return;
    
    let startTime: number;
    const duration = 2000; // 2 segundos de animação
    const startCount = 0;
    let animationFrameId: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Função de ease-out
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      const currentCount = Math.floor(easeOutQuart * (targetCount - startCount) + startCount);
      
      setCount(currentCount);
      
      if (percentage < 1) animationFrameId = requestAnimationFrame(animate);
      else setCount(targetCount);
    };
    
    animationFrameId = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [targetCount]);
  
  const isOver10k = count > 10000;
  const displayCount = isOver10k ? 10000 : count;
  const countString = String(displayCount).padStart(3, "0").split("");
  
  const othersCount = Math.max(0, count - 1);
  let subtitleText;
  
  if (!isLoaded && count === 0) subtitleText = "Carregando...";
  else if (isOver10k) subtitleText = "Você e mais de dez mil pessoas também abriram este link";
  else if (othersCount === 0) subtitleText = "Você foi a primeira pessoa a abrir este link";
  else if (othersCount === 1) subtitleText = "Você e mais uma pessoa também abriram este link";
  else subtitleText = `Você e outras pessoas abriram este link`;
  
  // eslint-disable-next-line react-hooks/refs
  if (count > 0) subtitleText += `, desde ${moment(datetimeInitCount.current).format("DD [de] MMMM [de] YYYY")}.`;
  else subtitleText += `.`
  
  return (
    <div className="min-h-screen bg-[#FFDBDB] flex flex-col justify-center px-8 md:px-32 lg:px-64 py-16">
      <main className="flex flex-col gap-12 max-w-[1200px]">
        <h1 className="text-title max-w-[800px]">{actionHasFinished && "(Ação finalizada)"} Oops! Você caiu em um ataque de phishing.</h1>
        
        <div className="flex flex-col gap-2">
          <span className="text-counter-tag">contador</span>
          
          <div className="flex flex-nowrap">
            {countString.map((digit, index) => (
              <div key={index} className="counter-box">
                {digit}
              </div>
            ))}
            {isOver10k && <div className="counter-box bg-transparent text-[#3C3C3C] text-[64px] !w-auto !ml-[-8px]">+</div>}
          </div>
          
          <p className="text-counter-subtitle mt-2">
            {subtitleText}
          </p>
        </div>
        
        <div className="flex flex-col gap-2 mt-4">
          <p className="text-discover max-w-[900px]">
            Descubra o que é phishing, como se proteger e reconhecer ataques como esse{" "}
            <Link
              // eslint-disable-next-line react-hooks/refs
              href={url.current ?? ""}
              rel="noopener noreferrer"
              target="_blank"
            >
              <b>acompanhando o projeto Escudo</b>
            </Link>.
          </p>
          
          <p className="text-footer-link mt-2">
            {
              renderText(
                "^ Este link te leva para " + (
                  // eslint-disable-next-line react-hooks/refs
                  (new URL(url?.current).hostname.replace("www.", "") || "") +
                  // eslint-disable-next-line react-hooks/refs
                  new URL(url?.current).pathname) || ""
              )}
          </p>
        </div>
        
        <div className="flex flex-col gap-2 mt-4">
          <p className="text-discover max-w-[900px]">
            Leia mais sobre cibersegurança{" "}
            <Link
              // eslint-disable-next-line react-hooks/refs
              href={website.current ?? ""}
              rel="noopener noreferrer"
              target="_blank"
            >
              <b>no nosso site</b>
            </Link>.
          </p>
          
          <p className="text-footer-link mt-2">
            {renderText(
              `^ Este link te leva para ${
                // eslint-disable-next-line react-hooks/refs
                new URL(website?.current).hostname.replace(/^www\./, "")
                // eslint-disable-next-line react-hooks/refs
              }${new URL(website?.current).pathname.replace(/\/$/, "")}`
            )}
          </p>
        </div>
      </main>
    </div>
  );
}
