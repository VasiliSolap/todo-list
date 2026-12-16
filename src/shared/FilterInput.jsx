import styles from "./Controls.module.css";

const MAX_SEARCH_LENGTH = 100;

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className={styles.control}>
      <label htmlFor="filterInput">Search todos:</label>
      <input
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Search by title..."
        maxLength={MAX_SEARCH_LENGTH}
      />
    </div>
  );
}

export default FilterInput;
