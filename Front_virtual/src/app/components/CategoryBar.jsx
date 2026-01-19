export default function CategoryBar({ categories = [], active, onPick }) {
    return (
      <div className="ml-categories">
        <div className="ml-container ml-categories__row">
          <div className="ml-categories__label">Categorías</div>
  
          <div className="ml-categories__list">
            {categories.map((c) => (
              <button
                key={c}
                className={`ml-cat ${active === c ? "is-active" : ""}`}
                onClick={() => onPick?.(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
  