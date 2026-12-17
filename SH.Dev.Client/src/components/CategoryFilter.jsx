
function CategoryFilter({ categories, selected, onChange }) {
    return (
        <div className="d-flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
                <button
                    key={category}
                    type="button"
                    className={`filter-btn ${
                        selected === category ? "active" : ""
                    }`}
                    onClick={() => onChange(category)}
                    aria-pressed={selected === category}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;
