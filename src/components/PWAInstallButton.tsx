import React, { useState } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          void handleClick();
        }}
        className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all flex items-center gap-1.5 text-xs border border-emerald-300/60 cursor-pointer font-bold whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd700]"
        title="Instalar aplicativo do Candinho no aparelho"
        aria-label="Instalar aplicativo do Candinho"
      >
        <Download size={14} />
        <span className="hidden sm:inline">Instalar App</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-[24px] bg-[#16213e] p-6 shadow-2xl border border-[#ffd700]/35 text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="Fechar guia de instalação"
              className="absolute top-4 right-4 bg-slate-800/80 hover:bg-rose-500 p-1.5 rounded-full text-white transition-all border border-slate-700 cursor-pointer"
            >
              <X size={16} />
            </button>
            <div className="mx-auto w-14 h-14 rounded-full bg-slate-800/80 border border-[#ffd700]/40 flex items-center justify-center text-2xl mb-3">
              📱
            </div>

            {isIOS ? (
              <>
                <h3 className="text-lg font-bold text-white">Instalar no iPhone / iPad</h3>
                <p className="mt-3 text-sm text-gray-200 leading-relaxed text-left">
                  1. Toque no botão <strong>Compartilhar</strong> na barra do Safari.
                  <br />
                  2. Role para baixo e toque em <strong>Adicionar à Tela de Início</strong>.
                </p>
              </>
            ) : isInIframe ? (
              <>
                <h3 className="text-lg font-bold text-white">Instalar o Candinho</h3>
                <p className="mt-3 text-sm text-gray-200 leading-relaxed text-left">
                  Como o Candinho está aberto dentro de outra janela, abra-o primeiro em uma aba direta do navegador para instalar no aparelho.
                </p>
                <a
                  href={typeof window !== "undefined" ? window.location.href : "/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full rounded-full bg-emerald-500 hover:bg-emerald-400 py-2.5 px-4 text-sm font-bold text-slate-950 transition-all inline-flex items-center justify-center gap-2"
                >
                  <ExternalLink size={15} />
                  Abrir em nova aba
                </a>
              </>
            ) : (
              <>
                <h3 className="text-lg font-bold text-white">Instalar o Candinho</h3>
                <div className="mt-3 text-sm text-gray-200 leading-relaxed text-left space-y-2">
                  <p>
                    <strong>No celular (Chrome):</strong> toque no menu <strong>⋮</strong> no canto superior direito e escolha <strong>Instalar aplicativo</strong> ou <strong>Adicionar à tela inicial</strong>.
                  </p>
                  <p>
                    <strong>No computador (Chrome / Edge):</strong> clique no ícone de instalação na barra de endereço ou no menu <strong>⋮ → Salvar e compartilhar → Instalar</strong>.
                  </p>
                  <p className="text-xs text-gray-300 pt-1">
                    Se você já instalou antes, procure o ícone do Candinho na tela inicial do aparelho.
                  </p>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-4 w-full rounded-full bg-[#ffd700] hover:bg-yellow-300 py-2.5 text-sm font-bold text-slate-900 cursor-pointer transition-all"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};
