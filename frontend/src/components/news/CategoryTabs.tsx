interface CategoryTabsProps {
  categories: string[];
  selected: string;
  onSelect: (cat: string) => void;
}

const CategoryTabs = ({ categories, selected, onSelect }: CategoryTabsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`category-chip ${
            selected === cat ? "category-chip-active" : "category-chip-inactive"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
