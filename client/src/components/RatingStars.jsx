const RatingStars = ({ value = 0, onChange }) => {
  const handleClick = (rating) => {
    if (onChange) {
      onChange(rating);
    }
  };

  return (
    <div className="bg-primary-container px-2 py-0.5 rounded-full inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          className="focus:outline-none hover:opacity-90 transition-opacity"
          aria-label={`Rate ${star} star${star === 1 ? '' : 's'}`}
        >
          <span
            className={`material-symbols-outlined ${
              star <= value ? 'text-[#C9A84C]' : 'text-amber-900/40'
            }`}
            style={{ fontVariationSettings: `'FILL' 1` }}
          >
            star
          </span>
        </button>
      ))}
    </div>
  );
};

export default RatingStars;

