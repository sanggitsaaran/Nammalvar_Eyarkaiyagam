import PropTypes from 'prop-types';
import { ChevronDown, X } from 'lucide-react';

const FilterPanel = ({ categories, filters, onFilterChange, onResetFilters, isMobile, onClose }) => {
  const handleCategoryChange = (category) => {
    const updatedCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: updatedCategories });
  };

  const handleAvailabilityChange = (value) => {
    onFilterChange({ ...filters, availability: value });
  };

  const hasActiveFilters = filters.categories.length > 0 || filters.availability !== 'all';

  return (
    <div className={`${
      isMobile
        ? 'fixed inset-0 z-50 bg-black/50 overflow-y-auto'
        : 'relative'
    }`}>
      <div className={`${
        isMobile
          ? 'bg-neutral-900 p-6'
          : 'bg-neutral-800 rounded-lg border border-neutral-700 p-6 sticky top-20 max-h-screen overflow-y-auto'
      }`}>
        <div className="space-y-6">
          {/* Header with Close Button */}
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-white">Filters</h2>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button
                  onClick={onResetFilters}
                  className="text-xs text-green-400 hover:text-green-300 underline transition"
                >
                  Reset All
                </button>
              )}
              {onClose && (
                <button
                  onClick={onClose}
                  className="text-white hover:text-red-400 hover:bg-neutral-700 p-1 rounded transition-all flex-shrink-0"
                  title="Close filters"
                  aria-label="Close filter panel"
                >
                  <X size={24} />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-300 mb-3 flex items-center gap-2">
              <ChevronDown size={16} />
              Category
            </h3>
            <div className="space-y-2 ml-4">
              {categories.map((category) => (
                <label key={category} className="flex items-center cursor-pointer hover:text-green-400 transition">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="w-4 h-4 rounded border-neutral-600 text-green-600 cursor-pointer accent-green-600"
                  />
                  <span className="ml-2 text-sm text-neutral-300">{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability Filter */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-300 mb-3 flex items-center gap-2">
              <ChevronDown size={16} />
              Availability
            </h3>
            <div className="space-y-2 ml-4">
              <label className="flex items-center cursor-pointer hover:text-green-400 transition">
                <input
                  type="radio"
                  name={isMobile ? "mobile-availability" : "availability"}
                  value="all"
                  checked={filters.availability === 'all'}
                  onChange={(e) => handleAvailabilityChange(e.target.value)}
                  className="w-4 h-4 cursor-pointer accent-green-600"
                />
                <span className="ml-2 text-sm text-neutral-300">All Products</span>
              </label>
              <label className="flex items-center cursor-pointer hover:text-green-400 transition">
                <input
                  type="radio"
                  name={isMobile ? "mobile-availability" : "availability"}
                  value="available"
                  checked={filters.availability === 'available'}
                  onChange={(e) => handleAvailabilityChange(e.target.value)}
                  className="w-4 h-4 cursor-pointer accent-green-600"
                />
                <span className="ml-2 text-sm text-neutral-300">Listed for order</span>
              </label>
              <label className="flex items-center cursor-pointer hover:text-green-400 transition">
                <input
                  type="radio"
                  name={isMobile ? "mobile-availability" : "availability"}
                  value="outofstock"
                  checked={filters.availability === 'outofstock'}
                  onChange={(e) => handleAvailabilityChange(e.target.value)}
                  className="w-4 h-4 cursor-pointer accent-green-600"
                />
                <span className="ml-2 text-sm text-neutral-300">Out of Stock</span>
              </label>
            </div>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="pt-4 border-t border-neutral-700">
              <p className="text-xs text-neutral-400 mb-2">Active Filters:</p>
              <div className="flex flex-wrap gap-2">
                {filters.categories.map((category) => (
                  <span
                    key={category}
                    className="bg-green-600/20 text-green-400 text-xs px-2 py-1 rounded flex items-center gap-1"
                  >
                    {category}
                    <button
                      onClick={() => handleCategoryChange(category)}
                      className="hover:text-green-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
                {filters.availability !== 'all' && (
                  <span className="bg-green-600/20 text-green-400 text-xs px-2 py-1 rounded flex items-center gap-1">
                    {filters.availability === 'available' ? 'Listed for order' : 'Out of Stock'}
                    <button
                      onClick={() => onFilterChange({ ...filters, availability: 'all' })}
                      className="hover:text-green-300"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

FilterPanel.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  filters: PropTypes.shape({ categories: PropTypes.array.isRequired, availability: PropTypes.string.isRequired }).isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onResetFilters: PropTypes.func.isRequired,
  isMobile: PropTypes.bool,
  onClose: PropTypes.func,
};

export default FilterPanel;
