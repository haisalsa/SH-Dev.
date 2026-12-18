function CategoryFilter({ categories, selected, onChange }) {
    return (
        <div
            className="category-filter-new"
            role="group"
            aria-label="Filter by category"
        >
            {categories.map((category) => (
                <button
                    key={category}
                    type="button"
                    className={`category-filter-btn ${
                        selected === category ? "active" : ""
                    }`}
                    onClick={() => onChange(category)}
                    aria-pressed={selected === category}
                >
                    {selected === category && (
                        <span
                            className="filter-sparkle"
                            aria-hidden="true"
                        >
                            ✦
                        </span>
                    )}

                    {category}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;