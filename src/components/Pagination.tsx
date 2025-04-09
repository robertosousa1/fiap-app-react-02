type Props = {
  page: number;
  hasNext: boolean;
  hasPrev: boolean;
  onNext: () => void;
  onPrev: () => void;
};

export default function Pagination({
  page,
  hasNext,
  hasPrev,
  onNext,
  onPrev,
}: Props) {
  return (
    <div className="flex justify-center gap-4 mt-8">
      <button
        onClick={onPrev}
        disabled={!hasPrev}
        className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
      >
        ⬅ Anterior
      </button>
      <span className="px-4 py-2 font-bold">{page}</span>
      <button
        onClick={onNext}
        disabled={!hasNext}
        className="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50"
      >
        Próximo ➡
      </button>
    </div>
  );
}
