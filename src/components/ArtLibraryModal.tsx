import React, { useMemo, useState } from "react";
import { BookOpen, Camera, Search, Sparkles, X } from "lucide-react";
import {
  BIBLIOTECA_OBRAS_CANDINHO,
  ColecaoObra,
  MISSAO_LEITURA_OBRAS,
  ObraBiblioteca
} from "../data/bibliotecaObrasCandinho";

interface ArtLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectObra: (obra: ObraBiblioteca) => void;
  onOpenImagePicker: () => void;
}

type FiltroColecao = "Todas" | ColecaoObra;

const COLECOES: { id: FiltroColecao; label: string }[] = [
  { id: "Todas", label: "Todas" },
  { id: "Arte Brasileira", label: "Arte Brasileira" },
  { id: "Arte Brasileira Contemporânea", label: "Contemporânea" },
  { id: "Arte Universal", label: "Do Mundo" }
];

function normalizarBusca(txt: string): string {
  return (txt || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function getLibraryThumbUrl(url: string): string {
  if (!url) return "";
  if (url.startsWith("/") || url.startsWith("data:") || url.includes("imgur.com")) {
    return url;
  }
  if (typeof window !== "undefined" && window.location.hostname.includes("github.io")) {
    return url;
  }
  return `/api/proxy-image?url=${encodeURIComponent(url)}`;
}

export const ArtLibraryModal: React.FC<ArtLibraryModalProps> = ({
  isOpen,
  onClose,
  onSelectObra,
  onOpenImagePicker
}) => {
  const [colecaoAtiva, setColecaoAtiva] = useState<FiltroColecao>("Todas");
  const [busca, setBusca] = useState("");

  const obrasFiltradas = useMemo(() => {
    const termo = normalizarBusca(busca);
    return BIBLIOTECA_OBRAS_CANDINHO.filter((obra) => {
      if (colecaoAtiva !== "Todas" && obra.colecao !== colecaoAtiva) {
        return false;
      }
      if (!termo) return true;
      return (
        normalizarBusca(obra.titulo).includes(termo) ||
        normalizarBusca(obra.artista).includes(termo) ||
        normalizarBusca(obra.colecao).includes(termo)
      );
    });
  }, [colecaoAtiva, busca]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-[26px] bg-[#16213e] border border-[#ffd700]/35 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-700/80 flex items-start justify-between gap-3 bg-slate-900/40">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[#ffd700] font-bold text-base sm:text-lg">
              <BookOpen size={20} className="shrink-0" />
              <h2>Biblioteca de Obras para Ler com o Candinho</h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-200 mt-1 leading-relaxed">
              {MISSAO_LEITURA_OBRAS}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar biblioteca de obras"
            className="bg-slate-800/90 hover:bg-[#e94560] p-2 rounded-full text-white transition-all border border-slate-700 cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Search + Upload custom photo + Filters */}
        <div className="p-3.5 sm:p-4 border-b border-slate-800 space-y-3 bg-slate-900/20">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por obra ou artista (ex.: Abaporu, Van Gogh, Kobra)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-900/80 border border-slate-700 focus:border-[#ffd700] text-sm text-white placeholder-slate-400 outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenImagePicker();
              }}
              className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shrink-0 shadow-sm"
            >
              <Camera size={16} />
              <span>Enviar foto ou desenho</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {COLECOES.map((col) => {
                const active = colecaoAtiva === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setColecaoAtiva(col.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                      active
                        ? "bg-[#ffd700] text-slate-950 border-[#ffd700]"
                        : "bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700"
                    }`}
                  >
                    {col.label}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-semibold text-[#ffd700]/90 px-2">
              {obrasFiltradas.length} {obrasFiltradas.length === 1 ? "obra" : "obras"}
            </span>
          </div>
        </div>

        {/* Artwork Grid */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 custom-scrollbar">
          {obrasFiltradas.length === 0 ? (
            <div className="text-center py-10 text-slate-300 text-sm">
              Nenhuma obra encontrada com esse nome. Tente outro termo ou envie uma foto! 🎨
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {obrasFiltradas.map((obra) => (
                <button
                  key={obra.id}
                  type="button"
                  onClick={() => {
                    onSelectObra(obra);
                    onClose();
                  }}
                  className="text-left p-3 rounded-2xl bg-slate-900/65 hover:bg-slate-800/90 border border-slate-700/80 hover:border-[#ffd700]/70 transition-all flex items-start gap-3 cursor-pointer group"
                >
                  {obra.imagemUrl ? (
                    <img
                      src={getLibraryThumbUrl(obra.imagemUrl)}
                      alt={obra.titulo}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#ffd700]/30 bg-slate-800"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl shrink-0 border border-[#ffd700]/25 bg-gradient-to-br from-[#686de0]/40 to-[#e94560]/30 flex items-center justify-center text-2xl">
                      🖼️
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-[#ffd700]/90">
                      {obra.colecao}
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#ffd700] transition-colors leading-snug line-clamp-1">
                      {obra.titulo}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                      {obra.artista} • {obra.ano}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2 leading-snug">
                      {obra.observacaoInicial}
                    </p>
                    {(obra.fonte || obra.creditoImagem) && (
                      <p className="text-[10px] text-[#ffd700]/80 mt-1 line-clamp-1 font-medium">
                        📷 Fonte: {obra.fonte || obra.creditoImagem}
                      </p>
                    )}
                  </div>
                  <Sparkles
                    size={15}
                    className="text-[#ffd700] opacity-60 group-hover:opacity-100 shrink-0 mt-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
