export default function CategorySelect({
  value = "",
  onChange,
  categories = [],
  required = false,
  maxLength = 100,
  disabled = false,
}) {
  const uniqueCategories = [
    ...new Map(
      categories
        .filter((category) => typeof category === "string")
        .map((category) => category.trim())
        .filter(Boolean)
        .map((category) => [category.toLowerCase(), category]),
    ).values(),
  ].sort((a, b) => a.localeCompare(b));

  const currentValue = value ?? "";

  const matchingCategory = uniqueCategories.find(
    (category) => category.toLowerCase() === currentValue.trim().toLowerCase(),
  );

  function handleBlur() {
    onChange(matchingCategory ?? currentValue.trim());
  }

  return (
    <div className="management-category-field">
      <select
        className="form-select portfolio-input management-input management-category-select"
        aria-label="Select existing category"
        value={matchingCategory ?? ""}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">+ Add new category</option>

        {uniqueCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <input
        id="category"
        type="text"
        className="form-control portfolio-input management-input"
        aria-label="Category name"
        placeholder="Enter category name"
        value={currentValue}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onBlur={handleBlur}
      />

      {matchingCategory ? (
        <p className="management-category-match">
          ✧ Using existing category: {matchingCategory}
        </p>
      ) : (
        <p className="management-category-hint">
          Select an existing category or enter a new one.
        </p>
      )}
    </div>
  );
}
